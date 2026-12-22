import DashboardController from './DashboardController'
import ProfileController from './ProfileController'
import BookController from './BookController'
import CartController from './CartController'
import OrderController from './OrderController'
import RegionController from './RegionController'
import InvoiceController from './InvoiceController'
import BillingController from './BillingController'
const Partner = {
    DashboardController: Object.assign(DashboardController, DashboardController),
ProfileController: Object.assign(ProfileController, ProfileController),
BookController: Object.assign(BookController, BookController),
CartController: Object.assign(CartController, CartController),
OrderController: Object.assign(OrderController, OrderController),
RegionController: Object.assign(RegionController, RegionController),
InvoiceController: Object.assign(InvoiceController, InvoiceController),
BillingController: Object.assign(BillingController, BillingController),
}

export default Partner