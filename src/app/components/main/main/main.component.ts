import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  OnInit,
  OnDestroy,
} from '@angular/core';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css'],
})
export class MainComponent implements AfterViewInit, OnInit, OnDestroy {
  images: string[] = [
    'img/car1.jpg',
    'img/car2.jpg',
    'img/car3.jpg',
    'img/car4.jpg',
    'img/car5.jpg',
    'img/car6.jpg',
    'img/car7.jpg',
    'img/car8.jpg',
    'img/car9.jpg',
    'img/car10.jpg',
    'img/car11.jpg',
    'img/car12.jpg',
    'img/car13.jpg',
    'img/car14.jpg',
    'img/car15.jpg',
    'img/car16.jpg',
    'img/car17.jpg',
    'img/car18.jpg',
  ];

  videos: string[] = [
    'img/bgvid1.mp4',
    'img/bgvid2.mp4',
    'img/bgvid3.mov',
    'img/bgvid4.mp4',
  ];

  @ViewChild('bgVideo') bgVideo!: ElementRef<HTMLVideoElement>;

  groupedImages: string[][] = [];
  currentIndex = 0;
  currentVideo = this.videos[0];
  private intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.changeVideo();
    }, 10000);
  }

  ngAfterViewInit(): void {
    // Első betöltésnél indítsuk el
    if (this.bgVideo && this.bgVideo.nativeElement) {
      this.bgVideo.nativeElement.play().catch((err) => {
        console.warn('Nem sikerült lejátszani induláskor:', err);
      });
    }
    this.groupImages();
  }

  changeVideo() {
    if (this.bgVideo && this.bgVideo.nativeElement) {
      // Fade out
      this.bgVideo.nativeElement.classList.add('fade-out');

      setTimeout(() => {
        // Videó forrás váltás
        this.currentIndex = (this.currentIndex + 1) % this.videos.length;
        this.currentVideo = this.videos[this.currentIndex];

        setTimeout(() => {
          // Betölt és fade in
          this.bgVideo.nativeElement.load();
          this.bgVideo.nativeElement.play().catch((err) => {
            console.warn('Nem sikerült automatikusan lejátszani:', err);
          });
          this.bgVideo.nativeElement.classList.remove('fade-out');
        }, 50);
      }, 1000); // fade out idő
    }
  }

  groupImages(): void {
    for (let i = 0; i < this.images.length; i += 3) {
      this.groupedImages.push(this.images.slice(i, i + 3));
    }
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
