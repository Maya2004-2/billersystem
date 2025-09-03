import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit, OnDestroy {

  showSplash = true;

  services = [
    {
      title: 'HOME.SERVICES.ELECTRICITY.TITLE',
      description: 'HOME.SERVICES.ELECTRICITY.DESCRIPTION',
      icon: 'https://cdn-icons-png.flaticon.com/128/8941/8941246.png'
    },
    {
      title: 'HOME.SERVICES.WATER.TITLE',
      description: 'HOME.SERVICES.WATER.DESCRIPTION',
      icon: 'https://cdn-icons-png.flaticon.com/128/4497/4497450.png'
    },
    {
      title: 'HOME.SERVICES.UNIVERSITY.TITLE',
      description: 'HOME.SERVICES.UNIVERSITY.DESCRIPTION',
      icon: 'https://cdn-icons-png.flaticon.com/128/8074/8074800.png'
    }
  ];

  slides = [
    {
      title: 'HOME.SLIDES.TITLE1',
      subtitle: 'HOME.SLIDES.SUBTITLE1',
      image: 'https://media.licdn.com/dms/image/v2/D4D12AQHkKFa6H14aUw/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1690824622257?e=2147483647&v=beta&t=aK1jpGO9J1bXf-6sxWlonw9Nl7D_47unT0PdmxCN1a4'
    },
    {
      title: 'HOME.SLIDES.TITLE2',
      subtitle: 'HOME.SLIDES.SUBTITLE2',
      image: 'https://blog.khamsat.com/wp-content/uploads/2021/07/-%D8%A3%D9%87%D9%85%D9%8A%D8%A9-%D8%A7%D9%84%D8%B9%D9%85%D9%84-%D8%A7%D9%84%D8%AC%D9%85%D8%A7%D8%B9%D9%8A-%D9%81%D9%8A-%D8%A8%D9%8A%D8%A6%D8%A9-%D8%A7%D9%84%D8%B9%D9%85%D9%84%D8%9F-2-e1625663357291.png'
    },
    {
      title: 'HOME.SLIDES.TITLE3',
      subtitle: 'HOME.SLIDES.SUBTITLE3',
      image: 'https://i.ytimg.com/vi/8zEIgbWyla4/maxresdefault.jpg'
    }
  ];

  currentSlide = 0;
  intervalId: any;

  constructor(private cd: ChangeDetectorRef, private translate: TranslateService) {
    translate.addLangs(['en', 'ar']);
    translate.setDefaultLang('en');

    const browserLang = translate.getBrowserLang();
    translate.use(browserLang && browserLang.match(/en|ar/) ? browserLang : 'en');
  }

  ngOnInit() {
    this.startAutoSlide();

    setTimeout(() => {
      this.showSplash = false;
    }, 3000);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 3000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.cd.detectChanges();
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  scrollToSection(sectionId: string): void {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
