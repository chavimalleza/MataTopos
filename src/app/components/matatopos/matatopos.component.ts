import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-matatopos',
  templateUrl: './matatopos.component.html',
  styleUrls: ['./matatopos.component.css']
})
export class MatatoposComponent implements OnInit, OnDestroy {
  score = 0;
  gameActive = false;
  gameInterval: any;
  molePosition: number | null = null;
  
  gridSize = 3;
  totalCells = this.gridSize * this.gridSize;
  moleAppearanceInterval = 1000;

  ngOnInit(): void {}

  startGame(): void {
    this.score = 0;
    this.gameActive = true;
    this.molePosition = null;
    
    this.gameInterval = setInterval(() => {
      this.showRandomMole();
    }, this.moleAppearanceInterval);
  }

  stopGame(): void {
    this.gameActive = false;
    if (this.gameInterval) {
      clearInterval(this.gameInterval);
    }
    this.molePosition = null;
  }

  showRandomMole(): void {
    if (!this.gameActive) return;
    
    this.molePosition = null;
    
    setTimeout(() => {
      if (this.gameActive) {
        this.molePosition = Math.floor(Math.random() * this.totalCells);
      }
    }, 100);
  }

  hitMole(): void {
    if (this.gameActive && this.molePosition !== null) {
      this.score++;
      this.molePosition = null;
    }
  }

  isMoleVisible(cellIndex: number): boolean {
    return this.gameActive && this.molePosition === cellIndex;
  }

  ngOnDestroy(): void {
    this.stopGame();
  }
}