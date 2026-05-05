import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Button } from '../../components/common/Button';

export default function NotFoundPage() {
  return (
    <PageWrapper className="flex flex-1 items-center justify-center">
      <div className="text-center">
        <h1 className="mb-2 font-sora text-6xl font-bold text-[#1A3A8F]">404</h1>
        <p className="mb-6 text-lg text-[#64748B]">Page not found.</p>
        <Link to="/">
          <Button variant="primary">
            <ArrowLeft size={16} className="mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
    </PageWrapper>
  );
}
