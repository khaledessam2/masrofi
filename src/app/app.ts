import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { TaglineStrip } from './components/tagline-strip/tagline-strip';
import { Features } from './components/features/features';
import { CardShowcase } from './components/card-showcase/card-showcase';
import { AppShowcase } from './components/app-showcase/app-showcase';
import { HowItWorks } from './components/how-it-works/how-it-works';
import { Faq } from './components/faq/faq';
import { SignupCounter } from './components/signup-counter/signup-counter';
import { Register } from './components/register/register';
import { SiteFooter } from './components/site-footer/site-footer';
import { ScrollTop } from './components/scroll-top/scroll-top';

@Component({
  selector: 'app-root',
  imports: [
    Navbar, Hero, TaglineStrip, Features, CardShowcase, AppShowcase,
    HowItWorks, Faq, SignupCounter, Register, SiteFooter, ScrollTop,
  ],
  templateUrl: './app.html',
})
export class App {}
