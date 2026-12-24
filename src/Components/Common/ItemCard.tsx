import * as React from 'react';
import Image from 'next/image';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

type ItemCardProps = {
  item: {
    imgsrc: string;
    altTxt: string;
    name: string;
    description: string;
  }
}
export default function ItemCard(props: ItemCardProps) {
  return (
    <Card sx={{ width: '100%', maxWidth: '300px', borderRadius: '8px', height: '370px' }}>
      <CardActionArea>
        <div style={{ position: 'relative', height: '180px' }}>
          <Image
            src={props?.item?.imgsrc}
            alt={props?.item?.altTxt}
            fill
            sizes="300px"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {props?.item?.name}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {props?.item?.description}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}