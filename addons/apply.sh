#!/bin/sh
# upmery.js 끝에 addons/*.js 를 붙입니다. 이미 붙어 있으면 그 부분을 새것으로 바꿉니다.
cd "$(dirname "$0")/.."
python3 - <<'PY'
import glob
s=open('upmery.js',encoding='utf-8').read()
m='\n/*UPMERY-ADDONS*/\n'
s=s.split(m)[0]
add=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('addons/*.js')))
open('upmery.js','w',encoding='utf-8').write(s+m+add)
PY
