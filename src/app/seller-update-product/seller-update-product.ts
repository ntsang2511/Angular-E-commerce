import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../services/product';
import { product } from '../data-type';

@Component({
  selector: 'app-seller-update-product',
  imports: [FormsModule],
  templateUrl: './seller-update-product.html',
  styleUrl: './seller-update-product.css'
})
export class SellerUpdateProduct implements OnInit{
  productData: undefined | product
  productMessage: undefined | string
  constructor(private route: ActivatedRoute, private product: Product) {}
  ngOnInit(): void {
    let productId = this.route.snapshot.paramMap.get('id')
    productId && this.product.getProduct(productId).subscribe((data) => {
      this.productData= data
    })
  }
  submit(data: product) {
    if(this.productData) {
      data.id = this.productData.id
    }
    this.product.updateProduct(data).subscribe((result) => {
      if(result) {
        this.productMessage= "Product has updated"
      }
    })
    setTimeout(() => {
      this.productMessage=undefined
    }, 3000)
  }
}
