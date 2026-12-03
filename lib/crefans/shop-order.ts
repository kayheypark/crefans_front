import type {ShopOrder} from '@/types/crefans-shop';

export function shopOrderKind(order:ShopOrder){
 if(order.method==='admin_grant'||order.environment==='admin')return 'admin';
 if(order.subscription)return 'subscription';
 return order.amount>0?'pack':'grant';
}

export const shopOrderLabels={pack:'개별 구매',subscription:'월 구독',admin:'운영 지급',grant:'무상 지급'} as const;
