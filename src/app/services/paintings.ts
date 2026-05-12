import { Injectable } from '@angular/core';
import { Painting } from '../models/painting';

@Injectable({
  providedIn: 'root'
})
export class PaintingsService {
  private readonly paintings: Painting[] = [
    {
      id: 'starry-night',
      title: 'Звёздная ночь',
      year: 1889,
      author: 'Винсент Ван Гог',
      width: 92.1,
      height: 73.7,
      location: 'Музей современного искусства, Нью-Йорк',
      imageUrl: 'assets/paintings/starry-night.png',
      thumbnailUrl: 'assets/paintings/starry-night.png',
      description: 'Одна из самых известных картин Ван Гога.'
    },
    {
      id: 'cafe-terrace',
      title: 'Ночная терраса кафе',
      year: 1888,
      author: 'Винсент Ван Гог',
      width: 80.7,
      height: 65.3,
      location: 'Музей Крёллер-Мюллер, Оттерло',
      imageUrl: 'assets/paintings/cafe-terrace.png',
      thumbnailUrl: 'assets/paintings/cafe-terrace.png',
      description: 'Картина с вечерним кафе и яркими цветами.'
    },
    {
      id: 'irises',
      title: 'Ирисы',
      year: 1889,
      author: 'Винсент Ван Гог',
      width: 93,
      height: 71,
      location: 'Музей Гетти, Лос-Анджелес',
      imageUrl: 'assets/paintings/irises.png',
      thumbnailUrl: 'assets/paintings/irises.png',
      description: 'Картина с цветами, написанная в 1889 году.'
    },
    {
      id: 'potato-eaters',
      title: 'Едоки картофеля',
      year: 1885,
      author: 'Винсент Ван Гог',
      width: 114,
      height: 82,
      location: 'Музей Ван Гога, Амстердам',
      imageUrl: 'assets/paintings/potato-eaters.png',
      thumbnailUrl: 'assets/paintings/potato-eaters.png',
      description: 'Ранняя работа художника о простой крестьянской жизни.'
    },
    {
      id: 'mona-lisa',
      title: 'Мона Лиза',
      year: 1503,
      author: 'Леонардо да Винчи',
      width: 53,
      height: 77,
      location: 'Лувр, Париж',
      imageUrl: 'assets/paintings/mona-lisa.png',
      thumbnailUrl: 'assets/paintings/mona-lisa.png',
      description: 'Очень известный портрет Леонардо да Винчи.'
    },
    {
      id: 'last-supper',
      title: 'Тайная вечеря',
      year: 1498,
      author: 'Леонардо да Винчи',
      width: 880,
      height: 460,
      location: 'Санта-Мария-делле-Грацие, Милан',
      imageUrl: 'assets/paintings/last-supper.png',
      thumbnailUrl: 'assets/paintings/last-supper.png',
      description: 'Фреска Леонардо да Винчи на религиозный сюжет.'
    },
    {
      id: 'girl-with-pearl',
      title: 'Девушка с жемчужной серёжкой',
      year: 1665,
      author: 'Ян Вермеер',
      width: 39,
      height: 44.5,
      location: 'Маурицхёйс, Гаага',
      imageUrl: 'assets/paintings/girl-with-pearl.png',
      thumbnailUrl: 'assets/paintings/girl-with-pearl.png',
      description: 'Портрет девушки в тёмном фоне.'
    },
    {
      id: 'milkmaid',
      title: 'Молочница',
      year: 1660,
      author: 'Ян Вермеер',
      width: 41,
      height: 45.5,
      location: 'Рейксмюсеум, Амстердам',
      imageUrl: 'assets/paintings/milkmaid.png',
      thumbnailUrl: 'assets/paintings/milkmaid.png',
      description: 'Бытовая сцена с мягким светом.'
    }
  ];

  getAll(): Painting[] {
    return this.paintings;
  }

  getById(id: string): Painting | undefined {
    return this.paintings.find((painting) => painting.id === id);
  }

  getByAuthor(author: string, excludedId: string): Painting[] {
    return this.paintings.filter((painting) => painting.author === author && painting.id !== excludedId);
  }
}
