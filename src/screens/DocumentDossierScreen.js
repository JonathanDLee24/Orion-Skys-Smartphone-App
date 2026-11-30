import React, { useCallback, useEffect, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, View } from 'react-native';
import Text from '../components/AppText';
import PrimaryButton from '../components/PrimaryButton';
import ScreenLayout, { useScreenStyles } from '../components/ScreenLayout';
import { downloadDossierPdf } from '../services/dossierPdfService';
import { createPreviewDelivery } from '../services/dossierDeliveryService';
import { fetchReceiptSummary, formatUpdatedAgo } from '../services/paymentReceiptsService';
import { colors, monoFont, useResponsiveLayout } from '../theme';

// Mock content for now; the dossier will load from the booking once the document service exists.

const dossier = { id: 'SKY-8902-A', event: 'Neon Lights Festival' };

const DOCUMENT_GROUPS = [
  { key: 'agreement', icon: '▤', title: 'Drone Show Service Agreement', status: 'VERIFIED', count: 1, updated: '2H AGO' },
  { key: 'waivers', icon: '⚇', title: 'Liability Waivers', status: 'PENDING', count: 12, updated: '5M AGO' },
  // Status, count and updated time come from the receipt service; see receiptGroup().
  { key: 'receipts', icon: '▭', title: 'Payment Receipts', status: 'VERIFIED', count: 1, updated: '—' },
  { key: 'flightPlans', icon: '➤', title: 'FAA Flight Plans', status: 'VERIFIED', count: 4, updated: '12H AGO' },
];

// The receipts group reflects the receipt actually attached to this dossier.
function receiptGroup(group, summary) {
  if (!summary) return group;
  return {
    ...group,
    status: summary.attached ? 'VERIFIED' : 'MISSING',
    count: summary.attached ? 1 : 0,
    updated: formatUpdatedAgo(summary.updatedAt),
  };
}

export default function DocumentDossierScreen({ navigation, route }) {
  const layout = useResponsiveLayout();
  const s = useScreenStyles();
  const [generating, setGenerating] = useState(false);
  const [receiptSummary, setReceiptSummary] = useState(null);
  const activeDossier = route?.params?.dossier || dossier;
  const adminMode = route?.params?.adminMode === true;

  const loadReceiptSummary = useCallback(() => {
    fetchReceiptSummary(activeDossier.id).then(setReceiptSummary).catch(() => setReceiptSummary(null));
  }, [activeDossier.id]);

  useEffect(() => { loadReceiptSummary(); }, [loadReceiptSummary]);
  // Refresh after returning from the receipt page, where it may have been replaced or removed.
  useEffect(() => (navigation?.addListener ? navigation.addListener('focus', loadReceiptSummary) : undefined), [navigation, loadReceiptSummary]);

  async function generatePdf() {
    setGenerating(true);
    try {
      await downloadDossierPdf(activeDossier.id);
    } catch (err) {
      const message = err.message || 'We could not generate the PDF. Please try again.';
      // React Native Alert has no web implementation; use the browser equivalent.
      if (Platform.OS === 'web') window.alert(message);
      else Alert.alert(message);
    } finally {
      setGenerating(false);
    }
  }

  return (
    <ScreenLayout
      caption={adminMode ? 'ADMIN OPERATIONS / CONTRACTS' : 'EMPLOYEE OPERATIONS / PAYMENTS'}
      label={`DOSSIER: ${activeDossier.id}`}
      title={activeDossier.event}
      headerBadge="● ONLINE"
      secure
      onLogoPress={adminMode ? () => navigation.navigate('AdminDashboard') : undefined}
      onBack={() => navigation.navigate(adminMode ? 'AdminContracts' : 'Dashboard')}
      backLabel={adminMode ? 'Back to contracts' : 'Back to account'}
      footer={<PrimaryButton title="Reconcile & Generate Complete PDF" loading={generating} onPress={generatePdf} />}
    >
      <Text style={[s.label, styles.sectionLabel]}>// COMPILED OPERATIONS PACKAGE</Text>
      <View testID="document-groups" style={[styles.groups, layout.wide && styles.wideGroups]}>
        {DOCUMENT_GROUPS.map((baseGroup) => {
          const group = baseGroup.key === 'receipts' ? receiptGroup(baseGroup, receiptSummary) : baseGroup;
          const verified = group.status === 'VERIFIED';
          const opensReceipts = adminMode && group.key === 'receipts';
          const Card = opensReceipts ? Pressable : View;
          const cardProps = opensReceipts ? {
            accessibilityRole: 'button',
            accessibilityLabel: 'Open payment receipts',
            onPress: () => navigation.navigate('PaymentReceipt', { dossier: activeDossier, adminMode }),
            style: ({ pressed }) => [s.card, layout.wide && styles.wideGroup, pressed && styles.pressed],
          } : { style: [s.card, layout.wide && styles.wideGroup] };
          return (
            <Card key={group.key} {...cardProps}>
              <View style={styles.groupHeader}>
                <Text style={styles.icon}>{group.icon}</Text>
                <Text style={[styles.groupTitle, layout.wide && styles.wideGroupTitle]}>{group.title.toUpperCase()}</Text>
                <Text style={[styles.status, verified ? styles.verified : styles.pending]}>{group.status}</Text>
              </View>
              <View style={[s.divider, styles.divider]} />
              <View style={styles.groupMeta}>
                <Text style={styles.metaText}>{group.count} {group.count === 1 ? 'DOC' : 'DOCS'}</Text>
                <Text style={styles.metaText}>UPDATED: {group.updated}</Text>
              </View>
            </Card>
          );
        })}
      </View>
      {adminMode && <View style={styles.previewAction}>
        <Text style={s.body}>Review the request contact, email subject, and documents before creating a simulated delivery preview.</Text>
        <PrimaryButton
          title="Review LAANC & delivery"
          testID="review-laanc-delivery"
          onPress={() => navigation.navigate('LaancDocumentReview', {
            dossier: activeDossier,
            ...(activeDossier.booking ? { booking: activeDossier.booking } : {}),
          })}
        />
        <Text style={s.body}>Email delivery is not configured. Preview the delivery confirmation using simulated data.</Text>
        <PrimaryButton title="Preview delivery status" testID="preview-delivery" onPress={() => {
          const delivery = createPreviewDelivery(activeDossier.id);
          navigation.navigate('DossierDelivery', { dossier: activeDossier, deliveryId: delivery.id });
        }} />
      </View>}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  sectionLabel: { marginBottom: 12 },
  previewAction: { gap: 12, marginTop: 16 },
  groups: {},
  wideGroups: { flexDirection: 'row', flexWrap: 'wrap', gap: 24 },
  wideGroup: { flexBasis: '45%', flexGrow: 1 },
  groupHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  icon: { color: colors.accent, fontSize: 16, width: 18, textAlign: 'center' },
  groupTitle: { flex: 1, color: colors.text, fontSize: 13, fontWeight: '700' },
  wideGroupTitle: { fontSize: 15 },
  status: { borderWidth: 1, borderRadius: 3, overflow: 'hidden', paddingHorizontal: 7, paddingVertical: 2, fontFamily: monoFont, fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
  verified: { color: colors.green, borderColor: colors.green, backgroundColor: '#04241C' },
  pending: { color: colors.gold, borderColor: colors.gold, backgroundColor: '#231700' },
  divider: { marginVertical: 12 },
  groupMeta: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  metaText: { color: colors.muted, fontFamily: monoFont, fontSize: 10 },
  pressed: { opacity: 0.72 },
});
