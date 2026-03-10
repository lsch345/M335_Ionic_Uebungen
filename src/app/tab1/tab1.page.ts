import { Component, OnInit, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AlertController, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonContent, IonList, IonItemSliding, IonItem, IonLabel, IonItemOptions, IonItemOption } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addOutline, createOutline, trashOutline } from 'ionicons/icons';
import { HeroService } from '../hero.service';
import { Hero } from '../hero';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [NgFor, RouterLink, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonContent, IonList, IonItemSliding, IonItem, IonLabel, IonItemOptions, IonItemOption]
})
export class Tab1Page implements OnInit {
  heroes: Hero[] = [];

  private heroService = inject(HeroService);
  private alertCtrl = inject(AlertController);

  constructor() {
    addIcons({ addOutline, createOutline, trashOutline });
  }

  ngOnInit() {
    this.heroes = this.heroService.getHeroes();
  }

  async openAddAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Neuen Helden erstellen',
      inputs: [
        { name: 'id', type: 'number', placeholder: 'ID' },
        { name: 'name', type: 'text', placeholder: 'Name' },
        { name: 'power', type: 'text', placeholder: 'Kraft (optional)' }
      ],
      buttons: [
        { text: 'Abbrechen', role: 'cancel' },
        {
          text: 'Speichern',
          handler: (data: any) => {
            const newHero: Hero = { id: +data.id, name: data.name, power: data.power };
            this.heroes = [...this.heroes, newHero];
          }
        }
      ]
    });
    await alert.present();
  }
}
