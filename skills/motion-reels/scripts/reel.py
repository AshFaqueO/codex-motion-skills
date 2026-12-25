"""Local orchestration for two animation engines. Python 3.12+."""
import argparse, hashlib, json, os, shutil, subprocess, sys, tarfile, tempfile, urllib.request
from pathlib import Path

ASSETS = Path(__file__).resolve().parents[1] / "assets"
PRESETS = json.loads((ASSETS/"presets/catalog.json").read_text(encoding="utf8"))
MODEL = "sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8"
MODEL_SHA = "32138e576b4f074155bb3c51f3a7c242c741948b5fce2c6e670cbf43ccd4775"
URL = "https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/" + MODEL + ".tar.bz2"
os.environ["PYTHONUTF8"] = "1"
os.environ["PYTHONDONTWRITEBYTECODE"] = "1"

def run(*args, capture=False):
    return subprocess.run([str(a) for a in args], check=True, text=True, encoding="utf8",
                          stdout=subprocess.PIPE if capture else None).stdout

def doctor():
    missing=[]
    for name in ("node","npm","ffmpeg","ffprobe"):
        path=shutil.which(name)
        print(name,path or "missing")
        if not path: missing.append(name)
    if missing: raise SystemExit("Install " + ", ".join(missing))
    if sys.version_info < (3,12): raise SystemExit("Use Python 3.12 or newer")
    print("Python",sys.version.split()[0],"| browser",os.getenv("CHROME","Chrome or Playwright Chromium"))

def write(name,obj):
    Path(name).write_text(json.dumps(obj,indent=2)+"\n",encoding="utf8")

def new(d,style):
    key=style.removeprefix("/")
    preset=PRESETS.get(key)
    style=preset["engine"] if preset else key
    seconds=40 if preset else 6
    doctor()
    if d.exists(): raise SystemExit("Choose a new project folder. Existing files were left in place.")
    shutil.copytree(ASSETS/style,d)
    for name in ["package.json","package-lock.json","words.py","mix.py"]:
        shutil.copy2(ASSETS/name,d/name)
    shutil.copy2(ASSETS.parent/"LICENSE",d/"LICENSE")
    if preset:
        scene=d/preset["scene"]
        shutil.copyfile(ASSETS/"presets"/(key+".js"),scene)
        if preset["coastlines"]:
            shutil.copyfile(ASSETS/"presets/coastlines.js",scene.parent/"coastlines.js")
    os.chdir(d)
    Path("audio").mkdir()
    write("reel.json",dict(style=style,seconds=seconds,audio=None,preset=key,cuts=preset["cuts"] if preset else [0,2,4] if style=="ink" else [0,3]))
    write("script.json",[])
    Path(".gitignore").write_text("node_modules/\n.venv/\nmodels/\naudio/\n*.mp4\n*.m4a\nstills/\n")
    write_timeline(style,seconds,[])
    run(shutil.which("npm"),"ci","--ignore-scripts","--no-audit","--no-fund")
    print("Created",d)

def model():
    folder=Path("models")
    target=folder/MODEL
    if target.exists(): raise SystemExit("Model directory exists. Check it before changing it.")
    folder.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=folder) as tmp:
        path=Path(tmp)/"model.tar.bz2"
        urllib.request.urlretrieve(URL,path)
        with path.open("rb") as stream:
            if hashlib.file_digest(stream,"sha256").hexdigest()!=MODEL_SHA:
                raise SystemExit("Model checksum mismatch")
        with tarfile.open(path) as tf:
            tf.extractall(tmp,filter="data")
        (Path(tmp)/MODEL).rename(target)

def write_timeline(style,seconds,words):
    if style=="ink":
        Path("web/words.js").write_text("const WORDS="+json.dumps(words)+";")
        Path("web/warp.js").write_text("window.WARP=null;")
    else:
        captions=[]
        if words:
            sys.path.insert(0,str(Path.cwd()))
            from captions import chunks
            for chunk in chunks(words):
                captions.append([chunk[0]["s"]," ".join(w["w"] for w in chunk),chunk[-1]["e"]+.14])
        Path("src/timing.js").write_text("export const DURATION="+str(seconds)+";\nexport const CAPTIONS="+json.dumps(captions)+";")

def duration(file):
    return float(run("ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",file,capture=True).strip())

def align(cfg,take):
    if not take or not take.is_file(): raise SystemExit("Pass --voice PATH")
    script=json.loads(Path("script.json").read_text(encoding="utf-8-sig"))
    if not isinstance(script,list) or not script or not all(isinstance(i,str) and i.strip() for i in script):
        raise SystemExit("Write script.json as a nonempty list of spoken sentences.")
    if take.resolve()==Path("audio/vo.wav").resolve():raise SystemExit("Keep the master recording outside audio/vo.wav")
    run("ffmpeg","-v","error","-y","-i",take,"-ac","1","-ar","44100","audio/vo.wav")
    run(sys.executable,"words.py","audio/vo.wav","script.json")
    cfg["audio"]="audio/vo.wav"
    words=json.loads(Path("audio/vo.words.json").read_text())
    if not words: raise SystemExit("No words detected")
    write_timeline(cfg["style"],cfg["seconds"],words)
    write("reel.json",cfg)
    print("Voice seconds",duration("audio/vo.wav"),"Target seconds",cfg["seconds"])

def verify(file,sec):
    info=json.loads(run("ffprobe","-v","error","-show_streams","-of","json",file,capture=True))
    v=next(s for s in info["streams"] if s["codec_type"]=="video")
    a=next(s for s in info["streams"] if s["codec_type"]=="audio")
    if (v["width"],v["height"],v["codec_name"],a["codec_name"])!=(1080,1920,"h264","aac"):
        raise SystemExit("Unexpected size or codecs")
    if int(v["nb_frames"])!=round(sec*30) or max(abs(float(s["duration"])-sec) for s in [v,a])>.04:
        raise SystemExit("Duration mismatch. Check reel.json, audio and the last shot.")
    run("ffmpeg","-v","error","-xerror","-i",file,"-f","null","-")
    print("Verified",file,v["nb_frames"],"frames",a["codec_name"])

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("action",choices=["styles","doctor","new","model","align","mix","stills","render","verify"])
    ap.add_argument("project",nargs="?",type=Path)
    ap.add_argument("--style",type=lambda v:v.removeprefix("/"),choices=["ink","orbit",*PRESETS],default="ink")
    ap.add_argument("--voice",type=Path)
    ap.add_argument("--times")
    ap.add_argument("--out",type=Path,default=Path("short.mp4"))
    args=ap.parse_args()
    if args.action=="styles":
        for name,item in PRESETS.items():
            print(f"/{name:15} {item['engine']:6} {item['description']}")
        return
    if args.action=="doctor":return doctor()
    if not args.project:ap.error("Specify a project folder")
    d=args.project.resolve()
    if args.action=="new":return new(d,args.style)
    take=args.voice.resolve() if args.voice else None
    os.chdir(d)
    cfg=json.loads(Path("reel.json").read_text(encoding="utf-8-sig"))
    sec=float(cfg["seconds"]); style=cfg["style"]
    if not 0<sec<=3600 or abs(sec*30-round(sec*30))>1e-5:raise SystemExit("Choose a positive frame-aligned duration up to an hour")
    if args.action=="model":return model()
    if args.action=="align":return align(cfg,take)
    if args.action=="mix":
        if not Path("audio/vo.wav").is_file():raise SystemExit("Align narration first")
        if duration("audio/vo.wav")>sec+.035:raise SystemExit("Increase reel.json seconds to fit narration")
        run(sys.executable,"mix.py")
        cfg["audio"]="audio/mix.wav"
        write("reel.json",cfg)
        return
    if args.action=="verify":return verify(args.out,sec)
    ink=style=="ink"
    if style not in ("ink","orbit"):raise SystemExit("Unknown style")
    if not os.getenv("CHROME"):
        for browser in [shutil.which("google-chrome"),shutil.which("chromium"),r"C:\Program Files\Google\Chrome\Application\chrome.exe","/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]:
            if browser and Path(browser).exists():
                os.environ["CHROME"]=browser
                break
    words=Path("audio/vo.words.json")
    write_timeline(style,sec,json.loads(words.read_text()) if words.exists() else [])
    renderer="render.js" if ink else "render.mjs"
    if args.action=="stills":
        times=args.times or ",".join(str(sec*p) for p in (.16,.46,.82))
        if not all(0<=float(t)<sec for t in times.split(",")):raise SystemExit("Preview times must fall inside the video")
        return run("node",renderer,"stills",times,"stills")
    if args.out.exists() or args.out.suffix.lower()!=".mp4":raise SystemExit("Choose a new .mp4 name using --out")
    track=cfg.get("audio")
    if track and duration(track)>sec+.035:raise SystemExit("Voice exceeds target duration. Adjust the timeline before rendering.")
    if not track:print("Rendering a silent demo")
    with tempfile.TemporaryDirectory(dir=".") as tmp:
        raw=Path(tmp)/"silent.mp4"
        run("node",renderer,"video",raw,30)
        if abs(duration(raw)-sec)>.035:raise SystemExit("Match the shot sequence to reel.json")
        audio=["-i",track] if track else ["-f","lavfi","-i","anullsrc=r=48000:cl=stereo"]
        final=Path(tmp)/"export.mp4"
        video=["-c:v","copy"] if ink else ["-vf","scale=1080:1920:flags=lanczos","-c:v","libx264","-crf","17","-pix_fmt","yuv420p"]
        run("ffmpeg","-v","error","-i",raw,*audio,"-map","0:v","-map","1:a",*video,"-af","apad,loudnorm=I=-14:TP=-1.5:LRA=9" if track else "anull","-c:a","aac","-aac_coder","fast","-b:a","192k","-ar","48000","-t",sec,"-movflags","+faststart",final)
        verify(final,sec)
        with final.open("rb") as src, args.out.open("xb") as dst:shutil.copyfileobj(src,dst)
        print(args.out.resolve())

if __name__=="__main__": main()
