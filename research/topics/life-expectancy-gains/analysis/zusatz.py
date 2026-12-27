"""Nachträgliche Zusatzrechnungen (nach Sicht der Hauptergebnisse, daher Z). python3 -I zusatz.py"""
import importlib.util,os,json,statistics as st
H=os.path.dirname(os.path.abspath(__file__))
s=importlib.util.spec_from_file_location('g',f'{H}/gewinne.py');g=importlib.util.module_from_spec(s);s.loader.exec_module(g)
S={c:g.ser(c,'Y65','B') for c in g.C}
print('Z1 Trendanteil: Median aller Länder / eigener Zuwachs, bestes 20-Jahres-Fenster')
for r in g.best(g.windows('Y65','B',20))[:12]: print(r['land'],r['von'],r['bis'],f"{r['zuwachs']:.2f} davon üblich {r['median']:.2f} = {100*r['median']/r['zuwachs']:.0f} %")
print('Z2 Irland um das Rauchverbot 29.3.2004: Steigung e65 je Jahr (Regression)')
def sl(c,a,b):
    y=[x for x in range(a,b+1) if x in S[c]]; m=st.mean(y); v=[S[c][x] for x in y]; return sum((p-m)*q for p,q in zip(y,v))/sum((p-m)**2 for p in y)
for a,b in((1985,1999),(1999,2003),(2004,2007),(2004,2010),(2010,2019)): print(a,b,{c:round(sl(c,a,b),2) for c in('IRL','GBR','FIN','KOR')},'Median',round(st.median(sl(c,a,b) for c in S if a in S[c] and b in S[c]),2))
for sx in 'MF': print(sx,{y:g.D[('IRL','Y65',sx)][y] for y in range(1996,2013)})
print('Z3 Frauen 1981-2001 (Dreijahresmittel)')
w=sorted([r for r in g.windows('Y65','F',20) if r['von']==1981],key=lambda r:-r['zuwachs']); print(len(w),[(r['land'],round(r['zuwachs'],2)) for r in w if r['land'] in('JPN','USA','DNK','NLD','DEU','GBR')],'Median',round(w[0]['median'],2))
for c in('DNK','USA','NLD','JPN','SWE'): print(c,{y:g.D[(c,'Y65','F')].get(y) for y in(1975,1980,1995,2000,2019)})
print('Z4 Anteil e65 am Gewinn ab Geburt, 1971-91 und 1998-2018 (nur Größenvergleich)')
for c in('KOR','JPN','IRL','EST','CZE','DNK'):
  for a,z in((1971,1991),(1998,2018)):
    p,q=g.smooth(g.ser(c,'Y0','B')),g.smooth(S[c])
    if a in p and z in p and a in q and z in q: print(c,a,z,'e0',round(p[z]-p[a],1),'e65',round(q[z]-q[a],1))
print('Z5 Auswahleffekt: feste Fenster statt bestes')
for a in(1971,1978,1988,1998):
  w=sorted([r for r in g.windows('Y65','B',20) if r['von']==a],key=lambda r:-r['zuwachs']); print(a,len(w),[(r['land'],round(r['zuwachs'],1)) for r in w[:5]],'Median',round(w[0]['median'],1))
print('Z6 Rundung/Bruch: Deutschland 2009-2013 und Eurostat')
e=json.load(open(f'{H}/eurostat_demo_mlexpec_65.json'));I=e['id'];Z=e['size'];d=e['dimension']
def eu(ge,sx,t):
    k=dict(freq=0,unit=0,sex=d['sex']['category']['index'][sx],age=0,geo=d['geo']['category']['index'][ge],time=d['time']['category']['index'][str(t)]);n=0
    for i,z in zip(I,Z): n=n*z+k[i]
    return e['value'].get(str(n))
print([(y,S['DEU'][y],eu('DE','M',y),eu('DE','F',y)) for y in(1985,1990,1991,1995,2000,2009,2010,2011,2012,2013)])
print('Z7 Rang 2023 und Tschechien je Jahrzehnt',[(c,round(g.smooth(S[c])[2023],2)) for c in('DEU','USA','KOR','JPN','IRL','DNK')])
