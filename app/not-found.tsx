import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-5">
      <div className="text-center max-w-md">
        <div className="font-display text-[10rem] font-bold leading-none bg-sunset bg-clip-text text-transparent">
          404
        </div>
        <h1 className="font-display text-2xl font-bold mt-4 mb-2">Signal lost</h1>
        <p className="text-white/60 mb-8">
          That page doesn't exist — or someone's dumped the body in Grassrivers. Either way, it's gone.
        </p>
        <Button asChild>
          <Link href="/">
            Back to the map
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
