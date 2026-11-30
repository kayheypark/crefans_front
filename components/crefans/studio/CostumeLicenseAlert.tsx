'use client';
import {Dialog} from '@/components/ui/Primitives';
import {DialogActions} from '@/components/ui/DialogActions';
import {Action} from '../ServiceUI';

// 2026-11-30 user request: picking a category or costume still under license review shows this short alert instead.
export function CostumeLicenseAlert({open,onClose,onChristmas}:{open:boolean;onClose:()=>void;onChristmas:()=>void}){
 return <Dialog open={open} onClose={onClose} title="라이선스 확인 중이에요">
  <p>현재 라이선스 확인 중이며 이용이 불가합니다.<br/>대신 크리스마스나 일반 의상을 사용해 보세요.</p>
  <DialogActions><Action variant="secondary" type="button" onClick={onClose}>닫기</Action><Action type="button" onClick={onChristmas}>크리스마스 의상 보기</Action></DialogActions>
 </Dialog>;
}
