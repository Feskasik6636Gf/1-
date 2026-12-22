"""Sound for a project: the kit's own sound.py, plus the project's extra effects from PROJECT/fx.py if there is one."""
import importlib.util, os, sys
sys.path.insert(0, "inkorama-animation/scripts")
import sound
f = os.path.join(sys.argv[1], "fx.py")
if os.path.exists(f):
    m = importlib.util.spec_from_file_location("story_fx", f); x = importlib.util.module_from_spec(m); m.loader.exec_module(x); sound.FX.update(x.fx(sound))
sound.main()
