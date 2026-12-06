import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SiteFooter } from './site-footer';

describe('SiteFooter', () => {
  let fixture: ComponentFixture<SiteFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteFooter],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteFooter);
    await fixture.whenStable();
  });

  it('renders a footer with contact and profile links', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('footer')).not.toBeNull();
    expect(element.textContent).toContain('Andres Almarcha');
    expect(element.querySelector('a[href="https://github.com/AndresALMA"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://www.linkedin.com/in/andres-almarcha-775110363/"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://wa.me/3515201040"]')).not.toBeNull();
  });
});
