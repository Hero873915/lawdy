import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import ContractForm from "@/components/sections/contract/ContractForm";

export default function Contract() {
    return (
        <>
            <Layout>
                <PageHeader title="계약서 작성" current_page="계약서 작성" />
                <ContractForm />
            </Layout>
        </>
    );
}