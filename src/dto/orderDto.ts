export interface Order{
id:number,
productName : string,
status:string,
amount:number,
createdAt:Date,
userId:number,
productId:number
}
export interface OrderFilterDto {
  userId?: number;
  offset: number;
  limit: number ;
  status?: string;
  searchText?: string;
   startDate?: Date ;
productId?:number
  endDate?: Date;
} 



