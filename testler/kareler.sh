#!/bin/bash
# Bir sahneyi kare kare tek resme döker.
# kareler.sh cikti/kule.jpg "return await __g.run('kule',900,20)" [kalite 0-2]
cd "$(dirname "$0")/.." && mkdir -p cikti
npx esbuild testler/sahne.js --bundle --format=iife --target=es2022 --loader:.json=json --outfile=cikti/sahne.js --log-level=warning || exit 1
echo '<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0}#h{position:fixed;inset:0}canvas{width:100%;height:100%;display:block}</style><div id="h"><canvas id="gl"></canvas></div><script src="sahne.js"></script>' > cikti/sahne.html
timeout 290 python3 testler/kareler.py "$1" "$2" "${3:-1}"
