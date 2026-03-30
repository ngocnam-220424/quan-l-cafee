import { MenuItem } from './types';

export const SIZE_MULTIPLIERS = {
  S: 1,
  M: 1.2,
  L: 1.5
};

export const MENU_ITEMS: MenuItem[] = [

  // ☕ COFFEE
  { id: 'coffee-1', name: 'Cà phê phin sữa', basePrice: 15000, category: 'Coffee', image: '1.jpg' },
  { id: 'coffee-2', name: 'Cà phê phin đen', basePrice: 15000, category: 'Coffee', image: '2.jpg' },
  { id: 'coffee-3', name: 'Cà phê ép sữa', basePrice: 15000, category: 'Coffee', image: '3.jpg' },
  { id: 'coffee-4', name: 'Cà phê ép đen', basePrice: 15000, category: 'Coffee', image: '4.jpg' },
  { id: 'coffee-5', name: 'Cà phê sữa đá', basePrice: 18000, category: 'Coffee', image: '5.jpg' },
  { id: 'coffee-6', name: 'Cà phê đen đá', basePrice: 15000, category: 'Coffee', image: '6.jpg' },
  { id: 'coffee-7', name: 'Cà phê sữa tươi', basePrice: 20000, category: 'Coffee', image: '' },
  { id: 'coffee-8', name: 'Cà phê muối', basePrice: 25000, category: 'Coffee', image: '' },
  { id: 'coffee-9', name: 'Bạc xỉu đá', basePrice: 18000, category: 'Coffee', image: '' },
  { id: 'coffee-10', name: 'Bạc xỉu nóng', basePrice: 18000, category: 'Coffee', image: '' },
  { id: 'coffee-11', name: 'Bạc xỉu kem', basePrice: 25000, category: 'Coffee', image: '' },
  { id: 'coffee-12', name: 'Cacao đá', basePrice: 20000, category: 'Coffee', image: '' },
  { id: 'coffee-13', name: 'Cacao nóng', basePrice: 20000, category: 'Coffee', image: '' },
  { id: 'coffee-14', name: 'Cacao kem', basePrice: 25000, category: 'Coffee', image: '' },
  { id: 'coffee-15', name: 'Milo dầm', basePrice: 20000, category: 'Coffee', image: '' },

  // 🍵 TRÀ
  { id: 'tea-1', name: 'Chanh đá', basePrice: 15000, category: 'Trà', image: '' },
  { id: 'tea-2', name: 'Chanh nóng', basePrice: 15000, category: 'Trà', image: '' },
  { id: 'tea-3', name: 'Trà đào đá', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-4', name: 'Trà đào nóng', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-5', name: 'Trà đào cam sả', basePrice: 30000, category: 'Trà', image: '' },
  { id: 'tea-6', name: 'Trà vải đá', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-7', name: 'Trà đào tắc', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-8', name: 'Trà lipton sữa', basePrice: 25000, category: 'Trà', image: '' },
  { id: 'tea-9', name: 'Trà dâu', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-10', name: 'Trà ổi', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-11', name: 'Trà việt quất', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-12', name: 'Trà xoài', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-13', name: 'Trà gừng', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-14', name: 'Trà gừng lipton', basePrice: 25000, category: 'Trà', image: '' },
  { id: 'tea-15', name: 'Trà lipton đá', basePrice: 25000, category: 'Trà', image: '' },
  { id: 'tea-16', name: 'Trà lipton nóng', basePrice: 25000, category: 'Trà', image: '' },
  { id: 'tea-17', name: 'Trà tắc xí muội', basePrice: 15000, category: 'Trà', image: '' },
  { id: 'tea-18', name: 'Trà tắc thái xanh', basePrice: 10000, category: 'Trà', image: '' },
  { id: 'tea-19', name: 'Trà chanh nóng', basePrice: 15000, category: 'Trà', image: '' },
  { id: 'tea-20', name: 'Trà chanh đá', basePrice: 20000, category: 'Trà', image: '' },
  { id: 'tea-21', name: 'Trà trái cây nhiệt đới', basePrice: 20000, category: 'Trà', image: '' },

  // 🥛 SỮA CHUA
  { id: 'yogurt-1', name: 'Sữa chua nếp cẩm', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-2', name: 'Sữa chua việt quất', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-3', name: 'Sữa chua cam', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-4', name: 'Sữa chua dâu tây', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-5', name: 'Sữa chua kiwi', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-6', name: 'Sữa chua đào', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-7', name: 'Sữa chua đá', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-8', name: 'Sữa chua thạch', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-9', name: 'Sữa chua hạt đác', basePrice: 25000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-10', name: 'Sữa chua hũ', basePrice: 10000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-11', name: 'Sữa chua chanh dây', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-12', name: 'Sữa chua xoài', basePrice: 20000, category: 'Sữa chua', image: '' },
  { id: 'yogurt-13', name: 'Sữa chua khoai môn', basePrice: 20000, category: 'Sữa chua', image: '' },

  // 🧋 TRÀ SỮA
  { id: 'milktea-1', name: 'Trà sữa thái xanh', basePrice: 15000, category: 'Trà sữa', image: '' },
  { id: 'milktea-2', name: 'Trà sữa khoai môn', basePrice: 20000, category: 'Trà sữa', image: '' },
  { id: 'milktea-3', name: 'Trà sữa socola', basePrice: 15000, category: 'Trà sữa', image: '' },
  { id: 'milktea-4', name: 'Trà sữa bạc hà', basePrice: 15000, category: 'Trà sữa', image: '' },
  { id: 'milktea-5', name: 'Trà sữa dâu', basePrice: 15000, category: 'Trà sữa', image: '' },
  { id: 'milktea-6', name: 'Trà sữa kem trứng', basePrice: 20000, category: 'Trà sữa', image: '' },
  { id: 'milktea-7', name: 'Trà sữa matcha', basePrice: 15000, category: 'Trà sữa', image: '' },
  { id: 'milktea-8', name: 'Matcha trà xanh', basePrice: 15000, category: 'Trà sữa', image: '' },
  { id: 'milktea-9', name: 'Matcha latte', basePrice: 20000, category: 'Trà sữa', image: '' },
  { id: 'milktea-10', name: 'Matcha latte kem muối', basePrice: 25000, category: 'Trà sữa', image: '' },
  { id: 'milktea-11', name: 'Sữa tươi trân châu đường đen', basePrice: 15000, category: 'Trà sữa', image: '' },

  // 🥤 SODA
  { id: 'soda-1', name: 'Soda chanh', basePrice: 20000, category: 'Soda', image: '' },
  { id: 'soda-2', name: 'Soda bạc hà', basePrice: 20000, category: 'Soda', image: '' },
  { id: 'soda-3', name: 'Soda dâu', basePrice: 20000, category: 'Soda', image: '' },
  { id: 'soda-4', name: 'Soda việt quất', basePrice: 20000, category: 'Soda', image: '' },
  { id: 'soda-5', name: 'Soda biển xanh', basePrice: 20000, category: 'Soda', image: '' },
  { id: 'soda-6', name: 'Soda táo xanh', basePrice: 20000, category: 'Soda', image: '' },
  { id: 'soda-7', name: 'Soda đào', basePrice: 20000, category: 'Soda', image: '' },
  { id: 'soda-8', name: 'Soda dưa lưới', basePrice: 20000, category: 'Soda', image: '' },
  { id: 'soda-9', name: 'Soda nho', basePrice: 20000, category: 'Soda', image: '' },
  { id: 'soda-10', name: 'Soda cam', basePrice: 20000, category: 'Soda', image: '' },

  // 🍹 NƯỚC ÉP
  { id: 'juice-1', name: 'Nước ép ổi', basePrice: 20000, category: 'Nước ép', image: '' },
  { id: 'juice-2', name: 'Nước ép dưa hấu', basePrice: 20000, category: 'Nước ép', image: '' },
  { id: 'juice-3', name: 'Nước ép dứa', basePrice: 25000, category: 'Nước ép', image: '' },
  { id: 'juice-4', name: 'Nước ép cam', basePrice: 20000, category: 'Nước ép', image: '' },
  { id: 'juice-5', name: 'Nước ép cà chua', basePrice: 20000, category: 'Nước ép', image: '' },
  { id: 'juice-6', name: 'Nước ép cà rốt', basePrice: 20000, category: 'Nước ép', image: '' },
  { id: 'juice-7', name: 'Nước ép táo', basePrice: 20000, category: 'Nước ép', image: '' },
  { id: 'juice-8', name: 'Nước dừa', basePrice: 20000, category: 'Nước ép', image: '' },

  // 🍮 KEM – CHÈ
  { id: 'dessert-1', name: 'Kem plan', basePrice: 18000, category: 'Kem – chè', image: '' },
  { id: 'dessert-2', name: 'Kem ly', basePrice: 15000, category: 'Kem – chè', image: '' },
  { id: 'dessert-3', name: 'Kem trộn', basePrice: 18000, category: 'Kem – chè', image: '' },
  { id: 'dessert-4', name: 'Kem plan trân châu', basePrice: 15000, category: 'Kem – chè', image: '' },
  { id: 'dessert-5', name: 'Chè dưỡng nhan', basePrice: 20000, category: 'Kem – chè', image: '' },

  // 🥜 SNACK
  { id: 'snack-1', name: 'Hạt dưa đỏ', basePrice: 15000, category: 'Hạt', image: '' },
  { id: 'snack-2', name: 'Hạt hướng dương', basePrice: 15000, category: 'Hạt', image: '' }

];