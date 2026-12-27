"""Lädt Todesfälle nach Ursache und Alter für Deutschland, 2023 (Eurostat hlth_cd_aro, Wohnbevölkerung, beide Geschlechter) und legt sie als todesursachen.csv ab."""
import csv, json, urllib.request
JAHR='2023'; CODES=['TOTAL','C18-C21','C33_C34','C50','J09-J11','V_Y85','ACC','W00-W19','F10','K70_K73_K74']
URL='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hlth_cd_aro?format=JSON&geo=DE&sex=T&resid=TOT_RESID&time='+JAHR+''.join('&icd10='+c for c in CODES)
d=json.load(urllib.request.urlopen(URL,timeout=50)); A=d['dimension']['age']['category']['index']; C=d['dimension']['icd10']['category']['index']
n=dict(zip(d['id'],d['size'])); order=d['id']
def val(age,code):
    i=0
    for k in order: i=i*n[k]+(A[age] if k=='age' else C[code] if k=='icd10' else 0)
    return d['value'].get(str(i))
ALTER=['Y%d-%d'%(a,a+4) for a in range(30,95,5)]+['Y_GE95','TOTAL']
with open('todesursachen.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['jahr','alter']+CODES)
    for a in ALTER: w.writerow([JAHR,a]+[val(a,c) for c in CODES])
