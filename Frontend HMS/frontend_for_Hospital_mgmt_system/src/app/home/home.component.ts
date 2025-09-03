import { Component, HostListener, OnInit, AfterViewInit } from '@angular/core';

declare const AOS: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit {

  ngOnInit(): void {
    this.initializeForms();
  }

  ngAfterViewInit(): void {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });

    this.initializeNavbar();
    this.initializeCounters();
    this.initializeBackToTop();
    this.initializeSmoothScrolling();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const navbar = document.getElementById('mainNavbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  }

  initializeCounters(): void {
    const counters = document.querySelectorAll('.stat-counter');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5, rootMargin: '0px 0px -100px 0px' });

    counters.forEach(counter => observer.observe(counter));
  }

  animateCounter(counter: HTMLElement): void {
    const target = parseInt(counter.getAttribute('data-count') || '0', 10);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current).toLocaleString();
      }
    }, 16);
  }

  initializeBackToTop(): void {
    const backToTopBtn = document.getElementById('backToTop');
    backToTopBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  initializeSmoothScrolling(): void {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', (e: Event) => {
        e.preventDefault();
        const targetId = (link as HTMLAnchorElement).getAttribute('href');
        const targetSection = document.querySelector(targetId!);
        if (targetSection) {
          const offsetTop = targetSection.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
      });
    });
  }

  initializeForms(): void {
    const contactForm = document.getElementById('contactForm') as HTMLFormElement;
    if (contactForm) {
      contactForm.addEventListener('submit', this.handleContactForm);
    }
  }

  handleContactForm(e: Event): void {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data: { [key: string]: any } = {};
    formData.forEach((value, key) => data[key] = value);
    console.log('Form submitted:', data);
    alert('Thank you for your message! We will get back to you soon.');
    form.reset();
  }

  handleDoctorLogin(): void {
    const email = (document.getElementById('doctorEmail') as HTMLInputElement).value;
    const password = (document.getElementById('doctorPassword') as HTMLInputElement).value;
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }
    console.log('Doctor login attempt:', { email, password });
    alert('Doctor login functionality would be implemented here');
  }

  handleAdminLogin(): void {
    const email = (document.getElementById('adminEmail') as HTMLInputElement).value;
    const password = (document.getElementById('adminPassword') as HTMLInputElement).value;
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }
    console.log('Admin login attempt:', { email, password });
    alert('Admin login functionality would be implemented here');
  }

  showNotification(message: string, type: 'success' | 'error' = 'success'): void {
    console.log(`${type.toUpperCase()}: ${message}`);
  }

  private initializeNavbar() { }
}
