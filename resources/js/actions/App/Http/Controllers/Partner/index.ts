import DashboardController from './DashboardController'
import ProfileController from './ProfileController'
import BookController from './BookController'
import CartController from './CartController'
import OrderController from './OrderController'
import RegionController from './RegionController'
import InvoiceController from './InvoiceController'
import BillingController from './BillingController'
import ChatController from './ChatController'
const Partner = {
    DashboardController: Object.assign(DashboardController, DashboardController),
ProfileController: Object.assign(ProfileController, ProfileController),
BookController: Object.assign(BookController, BookController),
CartController: Object.assign(CartController, CartController),
OrderController: Object.assign(OrderController, OrderController),
RegionController: Object.assign(RegionController, RegionController),
InvoiceController: Object.assign(InvoiceController, InvoiceController),
BillingController: Object.assign(BillingController, BillingController),
ChatController: Object.assign(ChatController, ChatController),
}

export default Partner