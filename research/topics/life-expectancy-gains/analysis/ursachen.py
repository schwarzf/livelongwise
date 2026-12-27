"""Z8 (nachträglich): Welche Todesursachen trugen den Rückgang der altersstandardisierten Sterberate? OECD DF_COM, alle Alter, je 100.000. python3 -I ursachen.py"""
import csv,os,statistics as st
H=os.path.dirname(os.path.abspath(__file__));D={}
for r in csv.DictReader(open(f'{H}/oecd_ursachen.csv')):
    if r['OBS_VALUE']: D.setdefault((r['REF_AREA'],r['DEATH_CAUSE']),{})[int(r['TIME_PERIOD'])]=float(r['OBS_VALUE'])
def m(c,k,y):
    s=D.get((c,k),{}); v=[s[t] for t in(y-1,y,y+1) if t in s]; return sum(v)/len(v) if len(v)>=2 else None
K={'_T':'alle','CICDCIRC':'Kreislauf','CICDISCH':'Herzkrankheit(ischäm.)','CICDCERV':'Schlaganfall','CICDTUME':'Krebs','CICDREPS':'Atemwege','CICDEXTC':'äußere'}
for a,z in((1998,2018),(1998,2004),(2000,2010)):
    print(f'\n{a}->{z} (Dreijahresmittel, mind. 2 Jahre)');n=[]
    for c in sorted({k[0] for k in D}):
        v={k:(m(c,k,a),m(c,k,z)) for k in K}
        if None in v['_T'] or None in v['CICDCIRC'] or None in v['CICDTUME']: continue
        d=v['_T'][0]-v['_T'][1]; sh={K[k]:100*(p-q)/d for k,(p,q) in v.items() if p is not None and q is not None and k!='_T'}
        n.append((100*d/v['_T'][0],c,v['_T'],sh))
    for r in sorted(n,reverse=True): print(r[1],f"{r[2][0]:.0f}->{r[2][1]:.0f} minus {r[0]:.0f} %",'| Anteil am Rückgang %:',{k:round(x) for k,x in r[3].items()})
    print('Median Anteil Kreislauf',round(st.median(r[3]['Kreislauf'] for r in n)),'Krebs',round(st.median(r[3]['Krebs'] for r in n)),'n',len(n))
