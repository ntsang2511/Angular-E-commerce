import { Component, OnInit } from '@angular/core';
import { Product } from '../services/product';
import { product } from '../data-type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seller-home',
  imports: [CommonModule],
  templateUrl: './seller-home.html',
  styleUrl: './seller-home.css'
})
export class SellerHome implements OnInit{
  productList: undefined | product[]
  productMessage: undefined | string;
  constructor(private product: Product) {

  }
  ngOnInit(): void {
    this.list()
  }

  deleteProduct(id: string) {
    this.product.deleteProduct(id).subscribe((result) => {
      if(result) {
        this.productMessage="Product is deleted"
        this.list()
      }
    })
    setTimeout(() => {
      this.productMessage=undefined
    }, 3000)
  }
  
  list() {
    this.product.productList().subscribe((result) => {
      if(result) {
        this.productList=result
      }
    })
  }
}
