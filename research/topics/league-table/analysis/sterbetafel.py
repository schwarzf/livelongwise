"""Lädt die amtliche Sterbetafel (Eurostat demo_mlifetable, beide Geschlechter zusammen) und legt sie als sterbetafel.csv ab."""
import csv, json, urllib.request
URL='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_mlifetable?format=JSON&sex=T&time=2024&geo={}&indic_de={}'
def load(geo,indic):
    d=json.load(urllib.request.urlopen(URL.format(geo,indic),timeout=40)); idx=d['dimension']['age']['category']['index']
    return {0 if a=='Y_LT1' else int(a[1:]):d['value'].get(str(k)) for a,k in idx.items() if a=='Y_LT1' or a[1:].isdigit()}
with open('sterbetafel.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['land','alter','sterbewahrscheinlichkeit','restlebenszeit'])
    for geo in ('DE','ES','SE','FR'):
        q,e=load(geo,'PROBDEATH'),load(geo,'LIFEXP')
        for a in sorted(q):
            if q[a] is not None and e.get(a) is not None: w.writerow([geo,a,q[a],e[a]])
