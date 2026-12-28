"""Panoyu gezer: bütün pano, bir an, açık kâğıt, yerinde sahne, düzenleme. pano.py [G Y]"""
import os,sys,subprocess
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));W,H=(sys.argv[1:3]+['1366','768'])[:2] if len(sys.argv)>2 else ('1366','768')
B="const q=s=>document.querySelector('#pn '+s),qq=s=>[...document.querySelectorAll('#pn '+s)];"
A=['pano',"location.hash='pano';await W(1800)",
'an',B+"q('[data-go=\"3\"]').click();await W(1200)",
'neden',B+"qq('[data-p=kaldir]')[2].click();await W(1300)",
'duz',B+"q('[data-is=duzenle]').click();await W(700)",
'sec',B+"qq('.dz [data-g]').at(-1).click();await W(1200);return q('.bar').textContent",
'ayr',B+"q('[data-is=birak]').click();q('[data-is=ayrintili]').click();await W(1200);return qq('.pc').length"]
sys.exit(subprocess.call([sys.executable,K+'/testler/ekran.py',W,H,f'file://{K}/dist/index.html?q=2',*A]))
