import { Injectable } from '@angular/core';
import { Hero } from './hero';
import { HEROES } from './mock-heroes';

@Injectable({ providedIn: 'root' })
export class HeroService {
  private heroes: Hero[] = [...HEROES];

  getHeroes(): Hero[]            { return this.heroes; }
  getHero(id: number): Hero | undefined { return this.heroes.find(h => h.id === id); }
  addHero(hero: Hero): void      { this.heroes.push(hero); }
}
