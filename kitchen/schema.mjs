// Writes the JSON-LD on the home page from the text people can see, so the two never disagree.
// Run from the repository root after changing the title, description, services or questions:
//   node kitchen/schema.mjs          rewrite it
//   node kitchen/schema.mjs --check  only say whether it is up to date
import {readFileSync,writeFileSync} from 'node:fs';
const html=readFileSync('index.html','utf8'),U='https://vaseo.xyz/';
const text=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const one=(re,what)=>{const m=html.match(re);if(!m)throw Error('Not found on the page: '+what);return text(m[1])};
const part=id=>{const m=html.match(new RegExp(`<section[^>]* id="${id}"[^>]*>([\\s\\S]*?)</section>`));if(!m)throw Error('No section '+id);return m[1]};
const title=one(/<title>([^<]+)/,'title'),description=one(/<meta name="description" content="([^"]+)/,'description');
const services=[...part('services').matchAll(/<li id="([\w-]+)"[^>]*>\s*<div>[\s\S]*?<h3>([\s\S]*?)<\/h3>[\s\S]*?<\/div>\s*<div><p>([\s\S]*?)<\/p>/g)].map(([,id,name,d])=>({'@type':'Service','@id':U+'#'+id,name:text(name),description:text(d),url:U+'#'+id,provider:{'@id':U+'#vasil'}}));
const questions=[...part('faq').matchAll(/<summary><h3>([\s\S]*?)<\/h3><\/summary>\s*<p>([\s\S]*?)<\/p>/g)].map(([,q,a])=>({'@type':'Question',name:text(q),acceptedAnswer:{'@type':'Answer',text:text(a)}}));
const want=[part('services').match(/<li id=/g).length,part('faq').match(/<details/g).length];
if(services.length!==want[0]||questions.length!==want[1])throw Error(`Read ${services.length} of ${want[0]} services and ${questions.length} of ${want[1]} questions`);
const graph=[
 {'@type':'WebSite','@id':U+'#website',url:U,name:'Vasil Andreev',inLanguage:'en-GB',publisher:{'@id':U+'#vasil'}},
 {'@type':'WebPage','@id':U+'#webpage',url:U,name:title,description,inLanguage:'en-GB',isPartOf:{'@id':U+'#website'},about:{'@id':U+'#vasil'},primaryImageOfPage:{'@type':'ImageObject',url:U+'kitchen/share.jpg',width:1200,height:630}},
 {'@type':'Person','@id':U+'#vasil',name:'Vasil Andreev',url:U,image:U+'photo.jpg',jobTitle:'GEO and SEO strategist',description,knowsAbout:['Generative engine optimisation','Answer engine optimisation','Search engine optimisation','Technical SEO','Local SEO','International SEO','YouTube SEO','Log file analysis','SEO automation','Content strategy'],sameAs:['https://www.linkedin.com/in/vasil-andreev-b34142219/'],makesOffer:services.map(s=>({'@type':'Offer',itemOffered:{'@id':s['@id']}}))},
 ...services,
 {'@type':'FAQPage','@id':U+'#faq',url:U+'#faq',isPartOf:{'@id':U+'#webpage'},mainEntity:questions}];
const json=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c');
const out=html.replace(/(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/,(_,a,b)=>a+json+b);
if(out===html)console.log(`Up to date: ${services.length} services, ${questions.length} questions`);
else if(process.argv.includes('--check')){console.error('Out of date. Run: node kitchen/schema.mjs');process.exit(1)}
else{writeFileSync('index.html',out);console.log(`Written: ${services.length} services, ${questions.length} questions`)}
