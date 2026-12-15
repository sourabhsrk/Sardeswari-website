import Image from 'next/image';
import { MenuItemType } from '@/types/commonTypes';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';

type MenuItemCardProps = {
  item: MenuItemType
}

export default function MenuItemCard({item}: MenuItemCardProps) {
  return (
    <div className="menuItemCard">
      <div className="itemdetails">
        <p className="itemName"><strong>{item?.name}</strong></p>
        <p className="itemDesc">{item?.description}</p>
        <div className="itemPQ">
          <p className='itemPrice'><strong>Price:&nbsp;</strong><CurrencyRupeeIcon sx={{fontSize: {xs: '12px', sm: '14px'}}}/>{item?.price}</p>
          {item?.quantity && <p className='itemQuantity'><strong>Qty:&nbsp;</strong>{item?.quantity}</p>}
        </div>
      </div>
      <div className="itemImage">
        <Image
          src={item.imgsrc}
          alt={item.altTxt}
          width={200}
          height={180}
          sizes="(max-width: 600px) 140px, 200px"
          loading="lazy"
        />
      </div>
    </div>
  )
}
