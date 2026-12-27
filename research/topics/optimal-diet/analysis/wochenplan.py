"""Wochenplan mit dem Bundeslebensmittelschlüssel 4.0 (MRI, CC BY 4.0, doi 10.25826/Data20251217-134202-0) durchrechnen.
Aufruf: python3 -I plan.py bls.csv . Mengen in g pro Woche, roh oder wie gekauft."""
import csv,sys
R={r['BLS Code']:r for r in csv.DictReader(open(sys.argv[1]))}
def v(code,c):
  x=next(b for a,b in R[code].items() if a.startswith(c+' '))
  try: return float(x)
  except (ValueError,TypeError): return 0.0
RICE=next(k for k,r in R.items() if r['Lebensmittelbezeichnung'] in('Reis unpoliert, roh','Reis unpoliert','Reis Vollkorn, roh'))  if any(r['Lebensmittelbezeichnung'] in('Reis unpoliert, roh','Reis unpoliert','Reis Vollkorn, roh') for r in R.values()) else None
B={'Haferflocken':('C133000',420,420),'Vollkornbrot':('B101000',840,840),'Vollkornnudeln':('E510000',240,240),'Naturreis':(RICE,300,300),
'Kartoffeln':('K110100',500,500),'Linsen, trocken':('H725100',120,240),'Kichererbsen, gekocht':('G770432',250,375),'Erbsen, Tiefkühl':('G760200',150,250),
'Tofu':('H861000',0,450),'Walnüsse':('H120100',90,90),'Mandeln':('H210100',50,50),'Sonnenblumenkerne':('H430100',40,60),'Leinsamen, geschrotet':('H410400',35,70),
'Äpfel':('F110100',500,500),'Birnen':('F130100',280,280),'Himbeeren':('F302100',360,360),'Bananen':('F503100',200,200),'Orangen':('F603100',200,200),
'Karotten':('G620100',450,450),'Paprika':('G543100',400,400),'Tomaten':('G561100',500,500),'Zwiebeln':('G480100',200,200),'Brokkoli':('G312100',350,350),
'Spinat, Tiefkühl':('G211200',150,150),'Grünkohl, Tiefkühl':('G322200',0,200),'Champignons':('K701100',150,150),
'Rapsöl':('Q180000',105,105),'Olivenöl':('Q120000',70,105),'Margarine':('Q400000',35,35),
'Milch 1,5 %':('M113200',1750,0),'Joghurt':('M141300',450,0),'Magerquark':('M713200',250,0),'Emmentaler':('M304600',150,0),
'Sojadrink':('H841100',0,3150),'Kabeljau':('T204100',120,0),'Hering':('T102100',120,0),'Eier':('E111100',180,0),'Hähnchen':('V416100',120,0),
'Zartbitterschokolade':('S560000',60,60),'Jodsalz':('R114000',14,14)}
N=['ENERCC','PROT625','FAT','FASAT','CHO','FIBT','CA','MG','FE','ZN','ID','VITB12','RIBF','FOL','VITC','NACL','F18:3CN3','F20:5CN3','F22:6CN3','VITD','K']
if __name__=='__main__':
  for k,(c,*_) in B.items(): print(f"{k:24}{c} {R[c]['Lebensmittelbezeichnung'][:60]}")
  for i,name in ((1,'fleischarm'),(2,'pflanzlich')):
    t={n:sum(v(b[0],n)*b[i]/100/7 for b in B.values()) for n in N}
    if i==2: t['CA']+=3150/7/100*(120-v('H841100','CA'))  # angereichert: 120 mg/100 ml
    print(name,{k:round(x,1) for k,x in t.items()})
    e=t['ENERCC']; print('  % Energie: Eiweiß',round(t['PROT625']*4/e*100),'Fett',round(t['FAT']*9/e*100),'gesättigt',round(t['FASAT']*9/e*100,1),'KH',round(t['CHO']*4/e*100))
    print('  Obst+Gemüse g/Tag',round(sum(b[i] for k,b in B.items() if b[0][0] in 'FG' and k not in('Kichererbsen, gekocht','Erbsen, Tiefkühl') or k=='Champignons')/7))
    for nut,lab in(('ID','Jod'),('CA','Kalzium'),('FE','Eisen')): print('  ',lab,sorted(((round(v(b[0],nut)*b[i]/700,1),k) for k,b in B.items()),reverse=True)[:6])
