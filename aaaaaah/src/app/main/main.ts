import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Child } from './child/child';
@Component({
  selector: 'app-main',
  imports: [Child, CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  hidetext = true;


  hide(){
    this.hidetext = false;
  }

  students = ['Nina', 'Marta', 'Sesili', 'Nia', 'Kato', 'Nini' ];

  info = [
    {
      name: 'Nina',
      lastname: 'Chachkhalia',
      age: 14
    }
  ]

  products = [
    {
      product: 'telefoni',
      price: '1800'
    },
    {
      product: 'computer',
      price: '2000',
    },
    {
      product: 'tablet',
      price: '600'
    },
    {
      product: 'groceries',
      price: '90'
    },
    {
      product: 'skami',
      price: '85'
    },
    {
      product: 'magida',
      price: '800'
    }
  ]


  productstwo = [
    {
      product: 'telefoni',
      price: '1800'
    },
    {
      product: 'computer',
      price: '2000',
    },
    {
      product: 'tablet',
      price: '600'
    },
    {
      product: 'magida',
      price: '800'
    }
  ]

  morethanhundred = false;
  aszemeti(){
    this.morethanhundred = true;
  }
}
