import { Component, OnInit } from '@angular/core';
import { Product } from '../services/product';
import { product } from '../data-type';
import { CommonModule } from '@angular/common';
import { faTrash, faEdit } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-seller-home',
  imports: [CommonModule, FontAwesomeModule, RouterModule],
  templateUrl: './seller-home.html',
  styleUrl: './seller-home.css'
})
export class SellerHome implements OnInit{
  productList: undefined | product[]
  productMessage: undefined | string;
  icon=faTrash
  iconEdit=faEdit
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
