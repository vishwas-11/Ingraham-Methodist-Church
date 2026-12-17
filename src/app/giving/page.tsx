import { redirect } from 'next/navigation';

export default function GivingRedirectPage() {
  redirect('/contact#support-our-mission');
}
