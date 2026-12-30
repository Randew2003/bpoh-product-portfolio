import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ABOUT_PREVIEW_GROUPS, aboutPreviewGroup, findAboutPreview, aboutCoverSources } from './aboutPreviewSlots.js';

const bpoh = { name: 'BPOH — Official Application', url: 'https://bpoh-two.vercel.app/' };
const raxwo = { name: 'Raxwo (Pvt) Ltd', url: 'https://raxwo.lk/' };
const image = (title, device, imageUrl, kind = 'screen') => ({ title, device, imageUrl, kind });

test('one independent dedicated cover per website', () => {
  const covers = ABOUT_PREVIEW_GROUPS.map(g => g.cover);
  assert.equal(covers.length, 2);
  assert.equal(new Set(covers.map(s => s.title)).size, 2);
  assert.equal(aboutPreviewGroup(raxwo).key, 'raxwo');
  assert.equal(aboutPreviewGroup(bpoh).key, 'bpoh');
});
test('existing main images automatically become the covers; secondary images are excluded', () => {
  const items = [
    image('bpoh-jobs', 'pc', '/sign.jpg'),
    image('bpoh-create-account', 'pc', '/create.jpg'),
    image('bpoh-about-extra', 'pc', '/extra.jpg'),
    image('raxwo-about-home', 'pc', '/home.jpg'),
    image('raxwo-about-services', 'pc', '/services.jpg'),
    image('raxwo-about-products', 'pc', '/products.jpg'),
  ];
  assert.deepEqual(aboutCoverSources(bpoh, items), ['/sign.jpg', '/portfolio/raxwo/bpoh-app-1.png']);
  assert.deepEqual(aboutCoverSources(raxwo, items), ['/home.jpg', '/portfolio/raxwo/raxwo-1.png']);
});
test('new dedicated cover takes priority while the previous main image remains a fallback', () => {
  const items = [
    image('bpoh-about-cover', 'pc', '/new.jpg'),
    image('bpoh-jobs', 'pc', '/sign.jpg'),
    image('raxwo-about-cover', 'pc', '/raxwo.jpg'),
    image('raxwo-about-home', 'pc', '/home.jpg'),
  ];
  assert.deepEqual(aboutCoverSources(bpoh, items), ['/new.jpg', '/sign.jpg', '/portfolio/raxwo/bpoh-app-1.png']);
  assert.deepEqual(aboutCoverSources(raxwo, items), ['/raxwo.jpg', '/home.jpg', '/portfolio/raxwo/raxwo-1.png']);
  assert.equal(findAboutPreview(items, ABOUT_PREVIEW_GROUPS[0].cover), items[0]);
});
test('missing or unrelated cover assets retain one static fallback', () => {
  const items = [
    image('raxwo-about-cover', 'pc', '/gallery.jpg', 'gallery'),
    image('raxwo-about-home', 'tab', '/wrong-device.jpg'),
    image('raxwo-about-services', 'pc', '/services.jpg')
  ];
  assert.deepEqual(aboutCoverSources(raxwo, items), ['/portfolio/raxwo/raxwo-1.png']);
  assert.deepEqual(aboutCoverSources({name:'Other',url:'https://example.com/'}, items, ['other.png', 'extra.png']), ['/portfolio/raxwo/other.png']);
  assert.deepEqual(aboutCoverSources({name:'Other',url:'https://example.com/'}, items), []);
});
