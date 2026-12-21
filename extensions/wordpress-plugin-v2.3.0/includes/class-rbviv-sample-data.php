<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class RBVIV_Sample_Data_V230 {
    public static function get_sample_report() {
        return array(
            'mode'                     => 'sample',
            'target_url'               => home_url( '/product/pro-espresso-machine/' ),
            'score'                    => 58,
            'grade'                    => 'D+',
            'statutory_exposure_range' => '$25,000 - $110,000 / yr EU EAA & ADA exposure',
            'revenue_leak_estimate'    => '18.4% estimated AI-agent checkout cart drop',
            'passed_count'             => 11,
            'failed_count'             => 4,
            'findings'                 => array(
                array(
                    'id'          => 'UCP-001',
                    'severity'    => 'Critical',
                    'category'    => 'AI-Checkout UCP/ACP',
                    'title'       => 'Missing /.well-known/ucp WooCommerce AI-Checkout Manifest',
                    'impact'      => 'Blocks autonomous AI shopping agents from discovering direct WooCommerce cart checkout.',
                    'fix_snippet' => "{\n  \"ucp_version\": \"2026-06\",\n  \"checkout_mode\": \"woocommerce_rest\",\n  \"eu_ai_act_art50_disclosed\": true\n}",
                ),
                array(
                    'id'          => 'WCAG-412',
                    'severity'    => 'Critical',
                    'category'    => 'WCAG 2.2 AA',
                    'title'       => 'Mini-cart icon button lacks accessible aria-label',
                    'impact'      => 'Violates WCAG 2.2 AA 4.1.2 and EU EAA EN 301 549 storefront compliance.',
                    'fix_snippet' => '<button type="button" class="wc-cart-btn" aria-label="Open shopping cart and proceed to checkout">Cart</button>',
                ),
                array(
                    'id'          => 'SCHEMA-02',
                    'severity'    => 'Critical',
                    'category'    => 'AI-Checkout UCP/ACP',
                    'title'       => 'Product JSON-LD missing Offer priceCurrency & InStock availability',
                    'impact'      => 'Causes 18%+ AI shopping comparison drop-off on WooCommerce product pages.',
                    'fix_snippet' => '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"WooCommerce SKU","offers":{"@type":"Offer","price":"249.00","priceCurrency":"USD","availability":"https://schema.org/InStock"}}</script>',
                ),
                array(
                    'id'          => 'AIACT-50',
                    'severity'    => 'High',
                    'category'    => 'EU AI Act',
                    'title'       => 'Storefront chat plugin missing EU AI Act Article 50 notice',
                    'impact'      => 'Requires machine- and human-readable disclosure before visitor prompt.',
                    'fix_snippet' => '<aside role="note" data-ai-disclosure="eu-ai-act-art-50">Automated AI shopping assistant (EU AI Act Art. 50).</aside>',
                ),
            ),
            'links'                    => array(
                'apify'   => 'https://apify.com/rbviv-systems/wcag-eaa-storefront-auditor',
                'x402'    => 'https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp',
                'calc'    => 'https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html',
                'turnkey' => 'https://github.com/raybv-iv/raybv-iv/issues?subject=Turnkey%20Storefront%20Remediation',
            ),
        );
    }
}
