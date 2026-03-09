export interface SellerApplication {
  shopName: string;
  ownerName: string;
  phone: string;
  address: string;
  identityNumber: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
}