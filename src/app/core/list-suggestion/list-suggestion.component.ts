import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css'] // <- avec un s
})
export class ListSuggestionComponent implements OnInit {

  // Liste de base
  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee'
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee'
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee'
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente'
    },
    {
      id: 5,
      title: 'Formation à la sécurité informatique',
      description: 'Organisation d\'une formation sur les bonnes pratiques de sécurité informatique pour tous les employés.',
      category: 'Formation',
      date: new Date('2025-02-05'),
      status: 'acceptee'
    }
  ];

  // Likes / favoris
  favorites: Suggestion[] = [];

  // Recherche
  searchTerm: string = '';
  filteredSuggestions: Suggestion[] = [];

  // --------- CYCLE DE VIE ----------

  ngOnInit(): void {
    // Au début, on affiche toute la liste
    this.filteredSuggestions = this.suggestions;
  }

  // --------- LIKE ----------

  onLike(s: Suggestion) {
    if ((s as any).likes == null) {
      (s as any).likes = 0;
    }
    (s as any).likes++;
  }

  // --------- FAVORIS ----------

  isFavorite(s: Suggestion): boolean {
    return this.favorites.includes(s);
  }

  toggleFavorite(s: Suggestion) {
    if (this.isFavorite(s)) {
      this.favorites = this.favorites.filter(f => f !== s);
    } else {
      this.favorites.push(s);
    }
  }

  // --------- RECHERCHE ----------

  onSearchChange(): void {
    const term = this.searchTerm.toLowerCase().trim();

    if (!term) {
      // Si la barre est vide -> on remet tout
      this.filteredSuggestions = this.suggestions;
      return;
    }

    this.filteredSuggestions = this.suggestions.filter(s =>
      s.title.toLowerCase().includes(term) ||
      s.category.toLowerCase().includes(term)
    );
  }

}
