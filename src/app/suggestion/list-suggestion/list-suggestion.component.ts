import { Component } from '@angular/core';
import { Suggestion } from './Suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent {

  titre: string = '';

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    }
  ];

  favorites: Suggestion[] = [];

  like(p: Suggestion) {
    p.nbLikes++;
  }

  get filteredSuggestions(): Suggestion[] {
    if (!this.titre) {
      return this.suggestions;
    }

    const value = this.titre.toLowerCase();

    return this.suggestions.filter(p =>
      p.title.toLowerCase().includes(value) ||
      p.category.toLowerCase().includes(value)
    );
  }

  get filteredFavorites(): Suggestion[] {
    if (!this.titre) {
      return this.favorites;
    }

    const value = this.titre.toLowerCase();

    return this.favorites.filter(p =>
      p.title.toLowerCase().includes(value) ||
      p.category.toLowerCase().includes(value)
    );
  }

  addToFavorites(p: Suggestion) {
    if (!this.favorites.includes(p)) {
      this.favorites.push(p);
    }
  }

  removeFromFavorites(p: Suggestion) {
    this.favorites = this.favorites.filter(f => f !== p);
  }
}
