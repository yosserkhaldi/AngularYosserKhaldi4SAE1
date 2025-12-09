import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

interface Suggestion {

}

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
    styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {

  form!: FormGroup;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  // Simuler auto-incrément
  lastId = 5;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.pattern('^[A-Z][a-zA-Z]*$')
        ]
      ],
      description: [
        '',
        [
          Validators.required,
          Validators.minLength(30)
        ]
      ],
      category: ['', Validators.required],

      date: [{ value: new Date().toISOString().substring(0,10), disabled: true }],
      status: [{ value: 'en attente', disabled: true }]
    });
  }

  submit() {
    if (this.form.invalid) return;

    const newSuggestion: Suggestion = {
      id: ++this.lastId,
      title: this.form.value.title,
      description: this.form.value.description,
      category: this.form.value.category,
      date: new Date(),
      status: 'en attente',
      Likes: 0
    };

    console.log('Nouvelle suggestion ajoutée : ', newSuggestion);

    // redirection vers la liste
    this.router.navigate(['/suggestions']);
  }
}
