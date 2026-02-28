import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  title:string="Welcome 4BI8";
  color:string=""; 
  list:any[]=[

    {id:1,name:"IPhone 14",price:1000,quantity:10},
    {id:2,name:"IPhone 15",price:2000,quantity:20},
    {id:3,name:"IPhone 16",price:3000,quantity:30}

  ];
   buy(product: any) {
    if (product.quantity > 0) {
      product.quantity--;
    } else {
      alert('Stock épuisé ❌');
    }
  }
}
