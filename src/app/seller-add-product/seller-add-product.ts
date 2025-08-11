import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../services/product';
import { product } from '../data-type';

@Component({
  selector: 'app-seller-add-product',
  imports: [FormsModule],
  templateUrl: './seller-add-product.html',
  styleUrl: './seller-add-product.css'
})
export class SellerAddProduct implements OnInit{
  addProductMessage: string | undefined
  constructor(private product: Product) {}
  ngOnInit(): void {
    
  }

  submit(data: product) {
    this.product.addProduct(data).subscribe((result) => {
      console.log(result)
      if(result) {
        this.addProductMessage="Product is added successfully!"
      }
    })
    setTimeout(() => {
      this.addProductMessage=undefined
    }, 3000)
  }
}
