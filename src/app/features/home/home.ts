import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { methodologies } from '../../core/data/methodology';
import { profilePhotoUrl } from '../../core/data/profile';
import { Skills } from '../../shared/components/skills/skills';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Skills],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly methodologies = methodologies;
  readonly profilePhotoUrl = profilePhotoUrl;
}
