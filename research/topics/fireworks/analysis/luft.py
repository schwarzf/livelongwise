"""Feinstaub (PM10) nach Mitternacht am 1. Januar, eigene Auswertung.
Daten: Umweltbundesamt, Stundenmittel aller Messstationen (31.12. und 1.1.), https://www.umweltbundesamt.de/daten/luft/luftdaten
Uhrzeit '01:00' = Mittel von 0 bis 1 Uhr. Stationen im städtischen Gebiet. Aufruf: python3 luft.py ORDNER"""
import csv,sys,statistics as st
from collections import defaultdict
P=sys.argv[1]; q=lambda x,p: sorted(x)[min(len(x)-1,int(p*len(x)))]
ban={2021,2022}; pool=defaultdict(list); ratio=[]; back=[]; n=0; share=[]
print('Jahr  Stationen  vorher | Median 0-1 1-2 2-3 3-4 5-6 8-9 12-13 Uhr | 90 % 0-1 Uhr  Höchstwert  Anteil>500')
for y in range(2018,2027):
  s=defaultdict(dict); kinds=set()
  for r in csv.DictReader(open(f'{P}/{y}.csv',encoding='utf-8-sig'),delimiter=';'):
    kinds.add(r['Stationsumgebung'])
    if r['Stationsumgebung']!='städtisches Gebiet': continue
    try: v=float(r['Messwert'].replace(',','.'))
    except (ValueError,AttributeError): continue
    if v<0: continue
    h=int(r['Uhrzeit'].strip("'")[:2]); d=r['Datum'][:2]
    s[r['Stationscode']][h if d=='01' else h-24]=v
  use={}
  for k,m in s.items():
    b=[m[h] for h in range(-23,-6) if h in m]   # 31.12., 0 bis 17 Uhr
    if len(b)>=12 and all(h in m for h in range(1,13)): use[k]=(st.mean(b),m)
  f=lambda h:[m[h] for _,m in use.values() if h in m]
  first=f(1)
  print(y,len(use),round(st.median(b for b,_ in use.values()),1),'|',*[round(st.median(f(h))) for h in (1,2,3,4,6,9,13)],'|',round(q(first,.9)),round(max(first)),f'{100*sum(v>500 for v in first)/len(first):.0f} %','(kein Verkauf)' if y in ban else '')
  if y in ban: continue
  for b,m in use.values():
    n+=1; pool['b'].append(b); pool[1].append(m[1]); b=max(b,1)
    ratio.append(m[1]/b)
    # Stunden, bis der Wert wieder höchstens doppelt so hoch ist wie am Tag davor und so bleibt
    late=[h for h in range(1,25) if m.get(h,0)>2*b]; back.append(max(late) if late else 0)
    fifty=[h for h in range(1,25) if m.get(h,0)>50]; share.append(max(fifty) if fifty else 0)
print('\nJahre mit Verkauf zusammen, Stationsnächte:',n)
print('erste Stunde: Mittel',round(st.mean(pool[1])),'Median',round(st.median(pool[1])),'| vorher Mittel',round(st.mean(pool['b']),1),'Median',round(st.median(pool['b']),1))
print('Verhältnis erste Stunde zu vorher: Median',round(st.median(ratio),1),'Quartile',round(q(ratio,.25),1),round(q(ratio,.75),1),'| Mittel/Mittel',round(st.mean(pool[1])/st.mean(pool['b']),1))
for name,x in(('über dem Doppelten des Vortags',back),('über 50 µg/m³',share)):
  print('Letzte Stunde',name,': Median',st.median(x),'Quartile',q(x,.25),q(x,.75),'| noch nach 2 Uhr',f'{100*sum(v>2 for v in x)/n:.0f} %','nach 4 Uhr',f'{100*sum(v>4 for v in x)/n:.0f} %','nach 8 Uhr',f'{100*sum(v>8 for v in x)/n:.0f} %')
