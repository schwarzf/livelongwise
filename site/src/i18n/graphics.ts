// Texte rund um Grafiken, die andere Websites übernehmen dürfen.
import type { Lang } from '.';

export const graphicTexts: Record<Lang, { download: string; copy: string; copied: string; failed: string; code: string; terms: string; tip: string; credit: string }> = {
  de: {
    download: 'Bild herunterladen', copy: 'Code zum Einbetten kopieren', copied: 'Code kopiert.', failed: 'Kopieren ging nicht. Markiere den Code und kopiere ihn von Hand.', code: 'Code zum Einbetten',
    terms: 'Du darfst diese Grafik unverändert auf deiner Website, in Vorträgen oder sozialen Netzwerken zeigen. Nenne dabei Livelongwise und verlinke diese Seite, wo ein Link möglich ist. Er darf auch „nofollow“ sein.',
    tip: 'Der Code lädt das Bild von unserer Website. Wenn du das nicht möchtest, lade es herunter und leg es bei dir ab.', credit: 'Grafik',
  },
  en: {
    download: 'Download image', copy: 'Copy embed code', copied: 'Code copied.', failed: 'Copying did not work. Select the code and copy it by hand.', code: 'Embed code',
    terms: 'You may show this graphic unchanged on your website, in talks or on social media. Please name Livelongwise and link to this page wherever a link is possible. The link may be “nofollow”.',
    tip: 'The code loads the image from our website. If you would rather not do that, download it and host it yourself.', credit: 'Graphic',
  },
  es: {
    download: 'Descargar imagen', copy: 'Copiar código para insertar', copied: 'Código copiado.', failed: 'No se pudo copiar. Selecciona el código y cópialo a mano.', code: 'Código para insertar',
    terms: 'Puedes mostrar este gráfico sin cambios en tu web, en charlas o en redes sociales. Menciona Livelongwise y enlaza esta página cuando sea posible. El enlace puede ser «nofollow».',
    tip: 'El código carga la imagen desde nuestro sitio. Si no lo quieres, descárgala y guárdala en tu web.', credit: 'Gráfico',
  },
};
