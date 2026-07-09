import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';

const { width } = Dimensions.get('window');

const CATEGORIES = ['All', 'Tech', 'Design', 'Business', 'Lifestyle', 'Health'];

const FEATURED_POST = {
  id: '1',
  title: 'The Future of Mobile Interfaces: Gestures Over Buttons',
  excerpt: 'How spatial computing and minimal UI are changing how we interact with our screens...',
  author: 'Sarah Jenkins',
  date: 'July 8, 2026',
  readTime: '5 min read',
  category: 'Design',
};

const RECENT_POSTS = [
  {
    id: '2',
    title: 'Demystifying React Native Architecture',
    excerpt: 'An in-depth look into the New Architecture, Fabric, and TurboModules.',
    date: 'July 6, 2026',
    readTime: '8 min read',
    category: 'Tech',
  },
  {
    id: '3',
    title: '10 Minimalist Workspaces for Productivity',
    excerpt: 'Curated setups designed to maximize focus and reduce cognitive overload.',
    date: 'July 5, 2026',
    readTime: '4 min read',
    category: 'Lifestyle',
  },
];

export default function BlogLandingPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerGreeting}>Good morning,</Text>
          <Text style={styles.headerTitle}>Ink & Thought</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Text style={styles.profileInitials}>JD</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Featured Section */}
        <Text style={styles.sectionTitle}>Featured Article</Text>
        <TouchableOpacity style={styles.featuredCard} activeOpacity={0.9}>
          {/* Visual placeholder for an image background / accent */}
          <View style={styles.featuredImagePlaceholder}>
            <Text style={styles.categoryBadge}>{FEATURED_POST.category}</Text>
          </View>
          <View style={styles.featuredBody}>
            <Text style={styles.featuredTitle}>{FEATURED_POST.title}</Text>
            <Text style={styles.featuredExcerpt} numberOfLines={2}>
              {FEATURED_POST.excerpt}
            </Text>
            <View style={styles.metaRow}>
              <Text style={styles.metaText}>{FEATURED_POST.author}</Text>
              <Text style={styles.metaDot}>•</Text>
              <Text style={styles.metaText}>{FEATURED_POST.readTime}</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Category Selector */}
        <View style={styles.categoryContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryTab,
                  activeCategory === category && styles.categoryTabActive,
                ]}
                onPress={() => setActiveCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryTabText,
                    activeCategory === category && styles.categoryTabTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recent Posts Feed */}
        <View style={styles.recentHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Stories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllLink}>See all</Text>
          </TouchableOpacity>
        </View>

        {RECENT_POSTS.map((post) => (
          <TouchableOpacity key={post.id} style={styles.postRow} activeOpacity={0.7}>
            <View style={styles.postTextContainer}>
              <Text style={styles.postCategory}>{post.category}</Text>
              <Text style={styles.postTitle} numberOfLines={2}>{post.title}</Text>
              <View style={styles.metaRow}>
                <Text style={styles.metaText}>{post.date}</Text>
                <Text style={styles.metaDot}>•</Text>
                <Text style={styles.metaText}>{post.readTime}</Text>
              </View>
            </View>
            {/* Small right thumbnail placeholder */}
            <View style={styles.thumbnailPlaceholder} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerGreeting: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1C1C1E',
    letterSpacing: -0.5,
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E5E5EA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D1D6',
  },
  profileInitials: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3A3A3C',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  featuredCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    overflow: 'hidden',
  },
  featuredImagePlaceholder: {
    height: 180,
    backgroundColor: '#1C1C1E', // Dark dramatic background for contrast
    padding: 16,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    overflow: 'hidden',
  },
  featuredBody: {
    padding: 20,
  },
  featuredTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1C1C1E',
    lineHeight: 28,
    marginBottom: 8,
  },
  featuredExcerpt: {
    fontSize: 14,
    color: '#636366',
    lineHeight: 20,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
  metaDot: {
    fontSize: 12,
    color: '#C7C7CC',
    marginHorizontal: 6,
  },
  categoryContainer: {
    marginTop: 24,
  },
  categoryScroll: {
    paddingHorizontal: 24,
  },
  categoryTab: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#E5E5EA',
    marginRight: 8,
  },
  categoryTabActive: {
    backgroundColor: '#1C1C1E',
  },
  categoryTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#636366',
  },
  categoryTabTextActive: {
    color: '#FFFFFF',
  },
  recentHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingRight: 24,
    marginTop: 12,
  },
  seeAllLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  postRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  postTextContainer: {
    flex: 1,
    paddingRight: 16,
  },
  postCategory: {
    fontSize: 11,
    fontWeight: '700',
    color: '#007AFF',
    textTransform: 'uppercase',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    lineHeight: 22,
    marginBottom: 8,
  },
  thumbnailPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#E5E5EA',
  },
});