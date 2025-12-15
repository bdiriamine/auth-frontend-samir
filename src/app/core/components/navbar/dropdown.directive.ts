import { Directive, HostListener, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDropdown]',
  standalone: true
})
export class DropdownDirective {
  private isOpen = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('document:click', ['$event'])
  onClick(event: Event) {
    const clickedInside = this.el.nativeElement.contains(event.target);
    
    if (!clickedInside && this.isOpen) {
      this.closeDropdown();
    }
  }

  @HostListener('click')
  toggleDropdown() {
    this.isOpen = !this.isOpen;
    const dropdown = this.el.nativeElement.querySelector('.dropdown-menu');
    
    if (dropdown) {
      if (this.isOpen) {
        this.renderer.removeClass(dropdown, 'hidden');
      } else {
        this.renderer.addClass(dropdown, 'hidden');
      }
    }
  }

  private closeDropdown() {
    this.isOpen = false;
    const dropdown = this.el.nativeElement.querySelector('.dropdown-menu');
    if (dropdown) {
      this.renderer.addClass(dropdown, 'hidden');
    }
  }
}