import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const searchText = e.currentTarget.elements['search-text'].value.trim();

  if (!searchText) {
    iziToast.info({
      message: 'Search field is empty. Please type a keyword.',
      position: 'topRight',
      timeout: 3000,
    });
    return;
  }

  clearGallery();
  showLoader();

  try {
    const images = await getImagesByQuery(searchText);
    if (!images.length) {
      iziToast.warning({
        message:
          'Sorry, there are no images matching your search query. Please try again!',
        position: 'topRight',
        timeout: 4000,
      });
      return;
    }
    createGallery(images);
  } catch (error) {
    iziToast.error({
      message: 'Network error. Please try later.',
      position: 'topRight',
      timeout: 4000,
    });
    console.error(error);
  } finally {
    hideLoader();
  }
});
