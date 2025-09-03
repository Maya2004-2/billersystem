import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavBarComponent } from './nav-bar/nav-bar';
import { TranslateModule, TranslateService, LangChangeEvent } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    NavBarComponent,
    TranslateModule  
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('ar');
    this.translate.setFallbackLang('en');
    this.translate.use('ar');  
  }

  ngOnInit() {
    this.setDirection(this.translate.currentLang || 'ar');

    this.translate.onLangChange.subscribe((event: LangChangeEvent) => {
      this.setDirection(event.lang);
    });
  }

  switchLanguage(lang: string) {
    this.translate.use(lang);
  }

  private setDirection(lang: string) {
    const htmlTag = document.documentElement;

    if (lang === 'ar') {
      htmlTag.setAttribute('dir', 'rtl');
      htmlTag.setAttribute('lang', 'ar');
      document.body.style.textAlign = 'right';  
    } else {
      htmlTag.setAttribute('dir', 'ltr');
      htmlTag.setAttribute('lang', 'en');
      document.body.style.textAlign = 'left';  
    }
  }
}
