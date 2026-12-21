<?php
/**
 * Plugin Name: RBVIV EAA, WCAG 2.2 & AI-Checkout Storefront Auditor
 * Plugin URI:  https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html
 * Description: Instant <1s Graded A-F WCAG 2.2 AA, EU EAA, EU AI Act Art. 50 & /.well-known/ucp WooCommerce AI-Checkout scorecard with 1-click ready-to-paste code fixes.
 * Version:     2.3.1
 * Author:      RBVIV Systems
 * License:     GPL-2.0-or-later
 * Text Domain: rbviv-eaa-ai-checkout-auditor
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

require_once plugin_dir_path( __FILE__ ) . 'includes/class-rbviv-sample-data.php';
require_once plugin_dir_path( __FILE__ ) . 'includes/class-rbviv-scanner.php';

class RBVIV_EAA_AI_Checkout_Auditor_Plugin_V230 {
    const OPTION_USED_AUDITS = 'rbviv_v230_free_audits_used';

    public function __construct() {
        add_action( 'admin_menu', array( $this, 'register_menu' ) );
        add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_assets' ) );
        add_action( 'wp_ajax_rbviv_v230_scan', array( $this, 'handle_ajax_scan' ) );
    }

    public function register_menu() {
        add_menu_page(
            'RBVIV Storefront Auditor',
            'Storefront Auditor',
            'manage_options',
            'rbviv-storefront-auditor',
            array( $this, 'render_admin_page' ),
            'dashicons-shield-alt',
            58
        );
    }

    public function enqueue_assets( $hook ) {
        if ( 'toplevel_page_rbviv-storefront-auditor' !== $hook ) {
            return;
        }
        wp_enqueue_style(
            'rbviv-admin-auditor-css',
            plugin_dir_url( __FILE__ ) . 'assets/admin-auditor.css',
            array(),
            '2.3.1'
        );
        wp_enqueue_script(
            'rbviv-admin-auditor-js',
            plugin_dir_url( __FILE__ ) . 'assets/admin-auditor.js',
            array(),
            '2.3.1',
            true
        );
        wp_localize_script(
            'rbviv-admin-auditor-js',
            'RBVIV_WP_AUDITOR',
            array(
                'ajaxUrl'      => admin_url( 'admin-ajax.php' ),
                'nonce'        => wp_create_nonce( 'rbviv_v230_nonce' ),
                'usedAudits'   => (int) get_option( self::OPTION_USED_AUDITS, 0 ),
                'sampleReport' => RBVIV_Sample_Data_V230::get_sample_report(),
            )
        );
    }

    public function handle_ajax_scan() {
        check_ajax_referer( 'rbviv_v230_nonce', 'nonce' );
        if ( ! current_user_can( 'manage_options' ) ) {
            wp_send_json_error( array( 'message' => 'Insufficient permissions' ), 403 );
        }
        $used = (int) get_option( self::OPTION_USED_AUDITS, 0 );
        if ( $used >= 3 ) {
            wp_send_json_error(
                array(
                    'limitReached' => true,
                    'usedAudits'   => 3,
                    'message'      => 'Free Preview: 3 of 3 Local Audits Used. Unlock site-wide Apify or x402 Pro below.',
                ),
                200
            );
        }
        update_option( self::OPTION_USED_AUDITS, $used + 1 );
        $report = RBVIV_Storefront_Scanner_V230::scan_local_homepage();
        wp_send_json_success(
            array(
                'usedAudits' => $used + 1,
                'report'     => $report,
            )
        );
    }

    public function render_admin_page() {
        $used = (int) get_option( self::OPTION_USED_AUDITS, 0 );
        ?>
        <div class="wrap rbviv-auditor-wrap">
            <h1>RBVIV EAA, WCAG 2.2 &amp; AI-Checkout Storefront Auditor <span>v2.3.1</span></h1>
            <div class="rbviv-actions">
                <button type="button" id="rbviv-btn-scan-wp" class="rbviv-btn-primary">Scan Active Page / Workspace</button>
                <button type="button" id="rbviv-btn-sample-wp" class="rbviv-btn-emerald">Try Instant Sample Storefront Audit</button>
            </div>
            <div class="rbviv-quota">
                <span id="rbviv-wp-quota-label">Free Preview: <?php echo esc_html( (string) $used ); ?> of 3 Local Audits Used</span>
            </div>
            <div class="rbviv-pills">
                <button type="button" class="rbviv-pill active" data-filter="ALL">All</button>
                <button type="button" class="rbviv-pill" data-filter="Critical">Critical</button>
                <button type="button" class="rbviv-pill" data-filter="AI-Checkout UCP/ACP">AI-Checkout UCP/ACP</button>
                <button type="button" class="rbviv-pill" data-filter="WCAG 2.2 AA">WCAG 2.2 AA</button>
                <button type="button" class="rbviv-pill" data-filter="EU AI Act">EU AI Act</button>
            </div>
            <div id="rbviv-wp-scorecard"></div>
            <section class="rbviv-pro-unlock">
                <h2>Unlock Unlimited Site-Wide &amp; CI/CD Audits</h2>
                <ul>
                    <li><a href="https://apify.com/rbviv-systems/wcag-eaa-storefront-auditor" target="_blank" rel="noopener noreferrer">Apify Store Batch Crawl ($0.025/page full WooCommerce catalog)</a></li>
                    <li><a href="https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp" target="_blank" rel="noopener noreferrer">Base USDC x402 Live MCP API ($0.015/call CI/CD gate)</a></li>
                    <li><a href="https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html" target="_blank" rel="noopener noreferrer">Free Interactive Agent Readiness &amp; Fee Calculator</a></li>
                    <li><a href="https://github.com/raybv-iv/raybv-iv/issues?subject=Turnkey%20Storefront%20Remediation">Fixed-Fee Turnkey B2B WooCommerce Remediation</a></li>
                </ul>
            </section>
            <div id="rbviv-wp-toast" class="rbviv-toast" hidden>Copied ready-to-paste fix to clipboard!</div>
        </div>
        <?php
    }
}

new RBVIV_EAA_AI_Checkout_Auditor_Plugin_V230();
