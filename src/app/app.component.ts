import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { TopBarComponent } from './component/top-bar/top-bar.component';
import { JollibeeComponent } from './component/jollibee/jollibee.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, TopBarComponent, JollibeeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  product = [
    {
      id: 1,
      img: 'https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/j/o/jollisaver_1-min.png',
      name: 'Siêu Tiết Kiệm 1',
      price: 50000,
    },
    {
      id: 2,
      img: 'https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/j/o/jollisavers_2-min.png',
      name: 'Siêu Tiết Kiệm 2',
      price: 50000,
    },
    {
      id: 3,
      img: 'https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/j/o/jollisavers_3-min.png',
      name: 'Siêu Tiết Kiệm 3',
      price: 50000,
    },
    {
      id: 4,
      img: 'https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/c/o/combo_329k.jpg',
      name: 'Sinh nhật thả ga, Teen quẩy siêu đã 1',
      price: 329000,
    },
    {
      id: 5,
      img: 'https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/c/o/combo_399k.jpg',
      name: 'Sinh nhật thả ga, Teen quẩy siêu đã 2',
      price: 399000,
    },
    {
      id: 6,
      img: 'https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/c/o/combo_449k.jpg',
      name: 'Sinh nhật thả ga, Teen quẩy siêu đã 3',
      price: 399000,
    },
    {
      id: 7,
      img: 'https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/m/_/m_n_ngon_ph_i_th_-_1.png',
      name: 'Combo Một Mình Ăn Ngon',
      price: 78000,
    },
    {
      id: 8,
      img: 'https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/m/_/m_n_ngon_ph_i_th_-_2_2__1.png',
      name: 'Cặp đôi ăn ý',
      price: 78000,
    },
    {
      id: 9,
      img: 'https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/m/_/m_n_ngon_ph_i_th_-_3.png',
      name: 'Combo Cả Nhà No Nê',
      price: 185000,
    },
  ];
}
