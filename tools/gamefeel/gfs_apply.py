# inserts the game-feel layer (gfs.css + gfs.js) before </body> of the Persona sheet; re-runnable (replaces its own block)
# usage: python -I -X utf8 tools/gamefeel/gfs_apply.py index.html
import sys,pathlib,time
p=pathlib.Path(sys.argv[1]);D=pathlib.Path(__file__).parent;b=p.read_bytes()
rd=lambda n:(D/n).read_bytes().replace(b'\r\n',b'\n')
blk=b'<style id="vs-gf-css">'+rd('gfs.css')+b'</style><script id="vs-gf-js">'+rd('gfs.js')+b'</script><!--/vs-gf-->'
S=b'<style id="vs-gf-css">';E=b'<!--/vs-gf-->'
if S in b:i=b.index(S);j=b.index(E,i)+len(E);b=b[:i]+blk+b[j:]
else:k=b.rindex(b'</body>');b=b[:k]+blk+b[k:]
for n in range(20):# the file can be briefly locked while a preview server reads it (Errno 22)
    try:p.write_bytes(b);break
    except OSError:time.sleep(.5)
else:raise SystemExit('write failed')
print('ok',len(blk))
