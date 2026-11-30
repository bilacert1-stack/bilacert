export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      ads_submissions: {
        Row: {
          companyName: string
          consent: boolean
          country: string
          createdAt: string
          email: string
          fullName: string
          id: string
          launchDate: string | null
          message: string
          phone: string | null
          product: string | null
          reports: string
          serviceId: string
          serviceName: string
        }
        Insert: {
          companyName: string
          consent: boolean
          country?: string
          createdAt?: string
          email: string
          fullName: string
          id?: string
          launchDate?: string | null
          message: string
          phone?: string | null
          product?: string | null
          reports?: string
          serviceId: string
          serviceName: string
        }
        Update: {
          companyName?: string
          consent?: boolean
          country?: string
          createdAt?: string
          email?: string
          fullName?: string
          id?: string
          launchDate?: string | null
          message?: string
          phone?: string | null
          product?: string | null
          reports?: string
          serviceId?: string
          serviceName?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          authorId: string | null
          authorName: string | null
          category: string | null
          content: string
          createdAt: string | null
          excerpt: string | null
          featured: boolean | null
          featuredImage: string | null
          id: string
          published: boolean | null
          publishedAt: string | null
          readTime: string | null
          seoDescription: string | null
          seoKeywords: string | null
          seoTitle: string | null
          slug: string
          tags: string | null
          thumbnail: string | null
          title: string
          updatedAt: string | null
          viewsCount: number | null
        }
        Insert: {
          authorId?: string | null
          authorName?: string | null
          category?: string | null
          content: string
          createdAt?: string | null
          excerpt?: string | null
          featured?: boolean | null
          featuredImage?: string | null
          id: string
          published?: boolean | null
          publishedAt?: string | null
          readTime?: string | null
          seoDescription?: string | null
          seoKeywords?: string | null
          seoTitle?: string | null
          slug: string
          tags?: string | null
          thumbnail?: string | null
          title: string
          updatedAt?: string | null
          viewsCount?: number | null
        }
        Update: {
          authorId?: string | null
          authorName?: string | null
          category?: string | null
          content?: string
          createdAt?: string | null
          excerpt?: string | null
          featured?: boolean | null
          featuredImage?: string | null
          id?: string
          published?: boolean | null
          publishedAt?: string | null
          readTime?: string | null
          seoDescription?: string | null
          seoKeywords?: string | null
          seoTitle?: string | null
          slug?: string
          tags?: string | null
          thumbnail?: string | null
          title?: string
          updatedAt?: string | null
          viewsCount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_posts_author_id_fkey"
            columns: ["authorId"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          email: string
          id: string
          message: string | null
          name: string | null
          phone: string | null
          service: string | null
          submittedAt: string
        }
        Insert: {
          email: string
          id?: string
          message?: string | null
          name?: string | null
          phone?: string | null
          service?: string | null
          submittedAt?: string
        }
        Update: {
          email?: string
          id?: string
          message?: string | null
          name?: string | null
          phone?: string | null
          service?: string | null
          submittedAt?: string
        }
        Relationships: []
      }
      emailAccounts: {
        Row: {
          accountName: string | null
          apiBaseUrl: string
          createdAt: string
          createdBy: string | null
          displayName: string | null
          id: string
          isEnabled: boolean
          lastSuccessfulSyncAt: string | null
          lastSyncedAt: string | null
          mailboxStatus: string | null
          primaryEmailAddress: string
          providerData: Json
          status: string
          timeZone: string | null
          updatedAt: string
          updatedBy: string | null
          zohoAccountId: string
          zohoUserId: string | null
        }
        Insert: {
          accountName?: string | null
          apiBaseUrl?: string
          createdAt?: string
          createdBy?: string | null
          displayName?: string | null
          id?: string
          isEnabled?: boolean
          lastSuccessfulSyncAt?: string | null
          lastSyncedAt?: string | null
          mailboxStatus?: string | null
          primaryEmailAddress: string
          providerData?: Json
          status?: string
          timeZone?: string | null
          updatedAt?: string
          updatedBy?: string | null
          zohoAccountId: string
          zohoUserId?: string | null
        }
        Update: {
          accountName?: string | null
          apiBaseUrl?: string
          createdAt?: string
          createdBy?: string | null
          displayName?: string | null
          id?: string
          isEnabled?: boolean
          lastSuccessfulSyncAt?: string | null
          lastSyncedAt?: string | null
          mailboxStatus?: string | null
          primaryEmailAddress?: string
          providerData?: Json
          status?: string
          timeZone?: string | null
          updatedAt?: string
          updatedBy?: string | null
          zohoAccountId?: string
          zohoUserId?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emailaccounts_createdby_fkey"
            columns: ["createdBy"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailaccounts_updatedby_fkey"
            columns: ["updatedBy"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      emailAttachments: {
        Row: {
          checksumSha256: string | null
          contentId: string | null
          createdAt: string
          disposition: string | null
          downloadedAt: string | null
          fileName: string
          id: string
          isInline: boolean
          messageId: string
          mimeType: string | null
          providerData: Json
          sizeInBytes: number
          storageBucket: string | null
          storagePath: string | null
          updatedAt: string
          zohoAttachmentId: string
        }
        Insert: {
          checksumSha256?: string | null
          contentId?: string | null
          createdAt?: string
          disposition?: string | null
          downloadedAt?: string | null
          fileName: string
          id?: string
          isInline?: boolean
          messageId: string
          mimeType?: string | null
          providerData?: Json
          sizeInBytes?: number
          storageBucket?: string | null
          storagePath?: string | null
          updatedAt?: string
          zohoAttachmentId: string
        }
        Update: {
          checksumSha256?: string | null
          contentId?: string | null
          createdAt?: string
          disposition?: string | null
          downloadedAt?: string | null
          fileName?: string
          id?: string
          isInline?: boolean
          messageId?: string
          mimeType?: string | null
          providerData?: Json
          sizeInBytes?: number
          storageBucket?: string | null
          storagePath?: string | null
          updatedAt?: string
          zohoAttachmentId?: string
        }
        Relationships: [
          {
            foreignKeyName: "emailAttachments_messageId_fkey"
            columns: ["messageId"]
            isOneToOne: false
            referencedRelation: "emailMessages"
            referencedColumns: ["id"]
          },
        ]
      }
      emailAuditEvents: {
        Row: {
          accountId: string
          action: string
          actorId: string | null
          createdAt: string
          entityId: string | null
          entityType: string
          id: string
          ipAddress: unknown
          metadata: Json
          requestId: string | null
        }
        Insert: {
          accountId: string
          action: string
          actorId?: string | null
          createdAt?: string
          entityId?: string | null
          entityType: string
          id?: string
          ipAddress?: unknown
          metadata?: Json
          requestId?: string | null
        }
        Update: {
          accountId?: string
          action?: string
          actorId?: string | null
          createdAt?: string
          entityId?: string | null
          entityType?: string
          id?: string
          ipAddress?: unknown
          metadata?: Json
          requestId?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emailAuditEvents_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailAuditEvents_actorId_fkey"
            columns: ["actorId"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      emailDrafts: {
        Row: {
          accountId: string
          askReceipt: boolean
          bccRecipients: Json
          ccRecipients: Json
          createdAt: string
          createdBy: string | null
          forwardOfMessageId: string | null
          fromAddress: string
          htmlContent: string | null
          id: string
          inReplyTo: string | null
          lastAutosavedAt: string
          lastError: string | null
          mailFormat: string
          providerData: Json
          referencesHeader: string | null
          replyToMessageId: string | null
          scheduledAt: string | null
          status: string
          subject: string
          textContent: string | null
          toRecipients: Json
          updatedAt: string
          zohoMessageId: string | null
        }
        Insert: {
          accountId: string
          askReceipt?: boolean
          bccRecipients?: Json
          ccRecipients?: Json
          createdAt?: string
          createdBy?: string | null
          forwardOfMessageId?: string | null
          fromAddress: string
          htmlContent?: string | null
          id?: string
          inReplyTo?: string | null
          lastAutosavedAt?: string
          lastError?: string | null
          mailFormat?: string
          providerData?: Json
          referencesHeader?: string | null
          replyToMessageId?: string | null
          scheduledAt?: string | null
          status?: string
          subject?: string
          textContent?: string | null
          toRecipients?: Json
          updatedAt?: string
          zohoMessageId?: string | null
        }
        Update: {
          accountId?: string
          askReceipt?: boolean
          bccRecipients?: Json
          ccRecipients?: Json
          createdAt?: string
          createdBy?: string | null
          forwardOfMessageId?: string | null
          fromAddress?: string
          htmlContent?: string | null
          id?: string
          inReplyTo?: string | null
          lastAutosavedAt?: string
          lastError?: string | null
          mailFormat?: string
          providerData?: Json
          referencesHeader?: string | null
          replyToMessageId?: string | null
          scheduledAt?: string | null
          status?: string
          subject?: string
          textContent?: string | null
          toRecipients?: Json
          updatedAt?: string
          zohoMessageId?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emailDrafts_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailDrafts_createdBy_fkey"
            columns: ["createdBy"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailDrafts_forwardOfMessageId_fkey"
            columns: ["forwardOfMessageId"]
            isOneToOne: false
            referencedRelation: "emailMessages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailDrafts_replyToMessageId_fkey"
            columns: ["replyToMessageId"]
            isOneToOne: false
            referencedRelation: "emailMessages"
            referencedColumns: ["id"]
          },
        ]
      }
      emailFolders: {
        Row: {
          accountId: string
          createdAt: string
          folderType: string
          id: string
          imapAccess: boolean | null
          isActive: boolean
          isArchived: boolean
          lastSyncedAt: string | null
          messageCount: number
          name: string
          path: string
          previousZohoFolderId: string | null
          providerData: Json
          unreadCount: number
          updatedAt: string
          zohoFolderId: string
        }
        Insert: {
          accountId: string
          createdAt?: string
          folderType: string
          id?: string
          imapAccess?: boolean | null
          isActive?: boolean
          isArchived?: boolean
          lastSyncedAt?: string | null
          messageCount?: number
          name: string
          path: string
          previousZohoFolderId?: string | null
          providerData?: Json
          unreadCount?: number
          updatedAt?: string
          zohoFolderId: string
        }
        Update: {
          accountId?: string
          createdAt?: string
          folderType?: string
          id?: string
          imapAccess?: boolean | null
          isActive?: boolean
          isArchived?: boolean
          lastSyncedAt?: string | null
          messageCount?: number
          name?: string
          path?: string
          previousZohoFolderId?: string | null
          providerData?: Json
          unreadCount?: number
          updatedAt?: string
          zohoFolderId?: string
        }
        Relationships: [
          {
            foreignKeyName: "emailFolders_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
        ]
      }
      emailIdentities: {
        Row: {
          accountId: string
          createdAt: string
          displayName: string | null
          emailAddress: string
          id: string
          isAlias: boolean
          isConfirmed: boolean
          isDefault: boolean
          isEnabled: boolean
          isPrimary: boolean
          providerData: Json
          updatedAt: string
          zohoSendMailId: string | null
        }
        Insert: {
          accountId: string
          createdAt?: string
          displayName?: string | null
          emailAddress: string
          id?: string
          isAlias?: boolean
          isConfirmed?: boolean
          isDefault?: boolean
          isEnabled?: boolean
          isPrimary?: boolean
          providerData?: Json
          updatedAt?: string
          zohoSendMailId?: string | null
        }
        Update: {
          accountId?: string
          createdAt?: string
          displayName?: string | null
          emailAddress?: string
          id?: string
          isAlias?: boolean
          isConfirmed?: boolean
          isDefault?: boolean
          isEnabled?: boolean
          isPrimary?: boolean
          providerData?: Json
          updatedAt?: string
          zohoSendMailId?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emailIdentities_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
        ]
      }
      emailLabels: {
        Row: {
          accountId: string
          color: string | null
          createdAt: string
          displayName: string
          id: string
          isActive: boolean
          providerData: Json
          sequence: number | null
          updatedAt: string
          zohoLabelId: string
        }
        Insert: {
          accountId: string
          color?: string | null
          createdAt?: string
          displayName: string
          id?: string
          isActive?: boolean
          providerData?: Json
          sequence?: number | null
          updatedAt?: string
          zohoLabelId: string
        }
        Update: {
          accountId?: string
          color?: string | null
          createdAt?: string
          displayName?: string
          id?: string
          isActive?: boolean
          providerData?: Json
          sequence?: number | null
          updatedAt?: string
          zohoLabelId?: string
        }
        Relationships: [
          {
            foreignKeyName: "emailLabels_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
        ]
      }
      emailMessageLabels: {
        Row: {
          createdAt: string
          labelId: string
          messageId: string
        }
        Insert: {
          createdAt?: string
          labelId: string
          messageId: string
        }
        Update: {
          createdAt?: string
          labelId?: string
          messageId?: string
        }
        Relationships: [
          {
            foreignKeyName: "emailMessageLabels_labelId_fkey"
            columns: ["labelId"]
            isOneToOne: false
            referencedRelation: "emailLabels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailMessageLabels_messageId_fkey"
            columns: ["messageId"]
            isOneToOne: false
            referencedRelation: "emailMessages"
            referencedColumns: ["id"]
          },
        ]
      }
      emailMessages: {
        Row: {
          accountId: string
          attachmentCount: number
          contentSyncedAt: string | null
          createdAt: string
          direction: string
          flagType: string
          folderId: string | null
          fromAddress: string | null
          hasAttachments: boolean
          hasInlineContent: boolean
          htmlContent: string | null
          id: string
          inReplyTo: string | null
          internetMessageId: string | null
          isArchived: boolean
          isDeleted: boolean
          isRead: boolean
          isResponded: boolean
          isSpam: boolean
          isTrashed: boolean
          lastSyncedAt: string | null
          mailFormat: string | null
          priority: number | null
          providerData: Json
          providerDeletedAt: string | null
          receivedAt: string | null
          referencesHeader: string | null
          replyToAddress: string | null
          searchVector: unknown
          senderName: string | null
          sentAt: string | null
          sizeInBytes: number | null
          snippet: string | null
          subject: string
          textContent: string | null
          threadId: string | null
          updatedAt: string
          zohoMessageId: string
        }
        Insert: {
          accountId: string
          attachmentCount?: number
          contentSyncedAt?: string | null
          createdAt?: string
          direction?: string
          flagType?: string
          folderId?: string | null
          fromAddress?: string | null
          hasAttachments?: boolean
          hasInlineContent?: boolean
          htmlContent?: string | null
          id?: string
          inReplyTo?: string | null
          internetMessageId?: string | null
          isArchived?: boolean
          isDeleted?: boolean
          isRead?: boolean
          isResponded?: boolean
          isSpam?: boolean
          isTrashed?: boolean
          lastSyncedAt?: string | null
          mailFormat?: string | null
          priority?: number | null
          providerData?: Json
          providerDeletedAt?: string | null
          receivedAt?: string | null
          referencesHeader?: string | null
          replyToAddress?: string | null
          searchVector?: unknown
          senderName?: string | null
          sentAt?: string | null
          sizeInBytes?: number | null
          snippet?: string | null
          subject?: string
          textContent?: string | null
          threadId?: string | null
          updatedAt?: string
          zohoMessageId: string
        }
        Update: {
          accountId?: string
          attachmentCount?: number
          contentSyncedAt?: string | null
          createdAt?: string
          direction?: string
          flagType?: string
          folderId?: string | null
          fromAddress?: string | null
          hasAttachments?: boolean
          hasInlineContent?: boolean
          htmlContent?: string | null
          id?: string
          inReplyTo?: string | null
          internetMessageId?: string | null
          isArchived?: boolean
          isDeleted?: boolean
          isRead?: boolean
          isResponded?: boolean
          isSpam?: boolean
          isTrashed?: boolean
          lastSyncedAt?: string | null
          mailFormat?: string | null
          priority?: number | null
          providerData?: Json
          providerDeletedAt?: string | null
          receivedAt?: string | null
          referencesHeader?: string | null
          replyToAddress?: string | null
          searchVector?: unknown
          senderName?: string | null
          sentAt?: string | null
          sizeInBytes?: number | null
          snippet?: string | null
          subject?: string
          textContent?: string | null
          threadId?: string | null
          updatedAt?: string
          zohoMessageId?: string
        }
        Relationships: [
          {
            foreignKeyName: "emailMessages_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailMessages_folderId_fkey"
            columns: ["folderId"]
            isOneToOne: false
            referencedRelation: "emailFolders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailMessages_threadId_fkey"
            columns: ["threadId"]
            isOneToOne: false
            referencedRelation: "emailThreads"
            referencedColumns: ["id"]
          },
        ]
      }
      emailOperations: {
        Row: {
          accountId: string
          actorId: string | null
          attempts: number
          completedAt: string | null
          createdAt: string
          id: string
          idempotencyKey: string
          lastError: string | null
          lockedAt: string | null
          lockedBy: string | null
          maxAttempts: number
          operationType: string
          payload: Json
          scheduledAt: string
          startedAt: string | null
          status: string
          targetType: string | null
          targetZohoId: string | null
          updatedAt: string
          zohoResponse: Json
        }
        Insert: {
          accountId: string
          actorId?: string | null
          attempts?: number
          completedAt?: string | null
          createdAt?: string
          id?: string
          idempotencyKey?: string
          lastError?: string | null
          lockedAt?: string | null
          lockedBy?: string | null
          maxAttempts?: number
          operationType: string
          payload?: Json
          scheduledAt?: string
          startedAt?: string | null
          status?: string
          targetType?: string | null
          targetZohoId?: string | null
          updatedAt?: string
          zohoResponse?: Json
        }
        Update: {
          accountId?: string
          actorId?: string | null
          attempts?: number
          completedAt?: string | null
          createdAt?: string
          id?: string
          idempotencyKey?: string
          lastError?: string | null
          lockedAt?: string | null
          lockedBy?: string | null
          maxAttempts?: number
          operationType?: string
          payload?: Json
          scheduledAt?: string
          startedAt?: string | null
          status?: string
          targetType?: string | null
          targetZohoId?: string | null
          updatedAt?: string
          zohoResponse?: Json
        }
        Relationships: [
          {
            foreignKeyName: "emailOperations_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailOperations_actorId_fkey"
            columns: ["actorId"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      emailRecipients: {
        Row: {
          createdAt: string
          displayName: string | null
          emailAddress: string
          id: string
          messageId: string
          recipientType: string
          sortOrder: number
        }
        Insert: {
          createdAt?: string
          displayName?: string | null
          emailAddress: string
          id?: string
          messageId: string
          recipientType: string
          sortOrder?: number
        }
        Update: {
          createdAt?: string
          displayName?: string | null
          emailAddress?: string
          id?: string
          messageId?: string
          recipientType?: string
          sortOrder?: number
        }
        Relationships: [
          {
            foreignKeyName: "emailRecipients_messageId_fkey"
            columns: ["messageId"]
            isOneToOne: false
            referencedRelation: "emailMessages"
            referencedColumns: ["id"]
          },
        ]
      }
      emailSyncRuns: {
        Row: {
          accountId: string
          createdAt: string
          createdCount: number
          deletedCount: number
          errorCount: number
          errorDetails: Json
          errorMessage: string | null
          fetchedCount: number
          finishedAt: string | null
          id: string
          metadata: Json
          startedAt: string
          status: string
          syncStateId: string | null
          syncType: string
          updatedCount: number
        }
        Insert: {
          accountId: string
          createdAt?: string
          createdCount?: number
          deletedCount?: number
          errorCount?: number
          errorDetails?: Json
          errorMessage?: string | null
          fetchedCount?: number
          finishedAt?: string | null
          id?: string
          metadata?: Json
          startedAt?: string
          status?: string
          syncStateId?: string | null
          syncType: string
          updatedCount?: number
        }
        Update: {
          accountId?: string
          createdAt?: string
          createdCount?: number
          deletedCount?: number
          errorCount?: number
          errorDetails?: Json
          errorMessage?: string | null
          fetchedCount?: number
          finishedAt?: string | null
          id?: string
          metadata?: Json
          startedAt?: string
          status?: string
          syncStateId?: string | null
          syncType?: string
          updatedCount?: number
        }
        Relationships: [
          {
            foreignKeyName: "emailSyncRuns_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailSyncRuns_syncStateId_fkey"
            columns: ["syncStateId"]
            isOneToOne: false
            referencedRelation: "emailSyncStates"
            referencedColumns: ["id"]
          },
        ]
      }
      emailSyncStates: {
        Row: {
          accountId: string
          checkpoint: Json
          createdAt: string
          folderId: string | null
          id: string
          lastAttemptAt: string | null
          lastError: string | null
          lastReceivedAt: string | null
          lastSuccessAt: string | null
          lockedAt: string | null
          lockedBy: string | null
          nextStart: number
          nextSyncAt: string | null
          pageSize: number
          resourceType: string
          scopeKey: string
          status: string
          updatedAt: string
        }
        Insert: {
          accountId: string
          checkpoint?: Json
          createdAt?: string
          folderId?: string | null
          id?: string
          lastAttemptAt?: string | null
          lastError?: string | null
          lastReceivedAt?: string | null
          lastSuccessAt?: string | null
          lockedAt?: string | null
          lockedBy?: string | null
          nextStart?: number
          nextSyncAt?: string | null
          pageSize?: number
          resourceType: string
          scopeKey: string
          status?: string
          updatedAt?: string
        }
        Update: {
          accountId?: string
          checkpoint?: Json
          createdAt?: string
          folderId?: string | null
          id?: string
          lastAttemptAt?: string | null
          lastError?: string | null
          lastReceivedAt?: string | null
          lastSuccessAt?: string | null
          lockedAt?: string | null
          lockedBy?: string | null
          nextStart?: number
          nextSyncAt?: string | null
          pageSize?: number
          resourceType?: string
          scopeKey?: string
          status?: string
          updatedAt?: string
        }
        Relationships: [
          {
            foreignKeyName: "emailSyncStates_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emailSyncStates_folderId_fkey"
            columns: ["folderId"]
            isOneToOne: false
            referencedRelation: "emailFolders"
            referencedColumns: ["id"]
          },
        ]
      }
      emailThreads: {
        Row: {
          accountId: string
          createdAt: string
          firstMessageAt: string | null
          hasAttachments: boolean
          id: string
          lastMessageAt: string | null
          lastSyncedAt: string | null
          messageCount: number
          participants: Json
          providerData: Json
          snippet: string | null
          subject: string
          unreadCount: number
          updatedAt: string
          zohoThreadId: string
        }
        Insert: {
          accountId: string
          createdAt?: string
          firstMessageAt?: string | null
          hasAttachments?: boolean
          id?: string
          lastMessageAt?: string | null
          lastSyncedAt?: string | null
          messageCount?: number
          participants?: Json
          providerData?: Json
          snippet?: string | null
          subject?: string
          unreadCount?: number
          updatedAt?: string
          zohoThreadId: string
        }
        Update: {
          accountId?: string
          createdAt?: string
          firstMessageAt?: string | null
          hasAttachments?: boolean
          id?: string
          lastMessageAt?: string | null
          lastSyncedAt?: string | null
          messageCount?: number
          participants?: Json
          providerData?: Json
          snippet?: string | null
          subject?: string
          unreadCount?: number
          updatedAt?: string
          zohoThreadId?: string
        }
        Relationships: [
          {
            foreignKeyName: "emailThreads_accountId_fkey"
            columns: ["accountId"]
            isOneToOne: false
            referencedRelation: "emailAccounts"
            referencedColumns: ["id"]
          },
        ]
      }
      form_submissions: {
        Row: {
          assignedTo: string | null
          company: string | null
          completedAt: string | null
          createdAt: string | null
          details: Json | null
          email: string
          formType: string
          fullName: string
          id: string
          industry: string | null
          internalNotes: string | null
          phone: string | null
          serviceId: string | null
          serviceName: string | null
          status: string
          updatedAt: string | null
        }
        Insert: {
          assignedTo?: string | null
          company?: string | null
          completedAt?: string | null
          createdAt?: string | null
          details?: Json | null
          email: string
          formType: string
          fullName: string
          id?: string
          industry?: string | null
          internalNotes?: string | null
          phone?: string | null
          serviceId?: string | null
          serviceName?: string | null
          status?: string
          updatedAt?: string | null
        }
        Update: {
          assignedTo?: string | null
          company?: string | null
          completedAt?: string | null
          createdAt?: string | null
          details?: Json | null
          email?: string
          formType?: string
          fullName?: string
          id?: string
          industry?: string | null
          internalNotes?: string | null
          phone?: string | null
          serviceId?: string | null
          serviceName?: string | null
          status?: string
          updatedAt?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "form_submissions_assigned_to_fkey"
            columns: ["assignedTo"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          category: string | null
          content: string | null
          createdAt: string | null
          description: string | null
          featured: boolean | null
          features: string[] | null
          href: string
          icon: string | null
          id: string
          image: string | null
          includes: string[] | null
          orderIndex: number | null
          pricing: number | null
          pricingPlans: Json | null
          processingTime: string | null
          processSteps: Json | null
          published: boolean | null
          requirements: string[] | null
          seoDescription: string | null
          seoKeywords: string | null
          seoTitle: string | null
          shortDescription: string | null
          slug: string
          successStory: Json | null
          thumbnail: string | null
          title: string
          updatedAt: string | null
        }
        Insert: {
          category?: string | null
          content?: string | null
          createdAt?: string | null
          description?: string | null
          featured?: boolean | null
          features?: string[] | null
          href: string
          icon?: string | null
          id?: string
          image?: string | null
          includes?: string[] | null
          orderIndex?: number | null
          pricing?: number | null
          pricingPlans?: Json | null
          processingTime?: string | null
          processSteps?: Json | null
          published?: boolean | null
          requirements?: string[] | null
          seoDescription?: string | null
          seoKeywords?: string | null
          seoTitle?: string | null
          shortDescription?: string | null
          slug: string
          successStory?: Json | null
          thumbnail?: string | null
          title: string
          updatedAt?: string | null
        }
        Update: {
          category?: string | null
          content?: string | null
          createdAt?: string | null
          description?: string | null
          featured?: boolean | null
          features?: string[] | null
          href?: string
          icon?: string | null
          id?: string
          image?: string | null
          includes?: string[] | null
          orderIndex?: number | null
          pricing?: number | null
          pricingPlans?: Json | null
          processingTime?: string | null
          processSteps?: Json | null
          published?: boolean | null
          requirements?: string[] | null
          seoDescription?: string | null
          seoKeywords?: string | null
          seoTitle?: string | null
          shortDescription?: string | null
          slug?: string
          successStory?: Json | null
          thumbnail?: string | null
          title?: string
          updatedAt?: string | null
        }
        Relationships: []
      }
      task_todos: {
        Row: {
          createdAt: string
          done: boolean
          id: string
          taskId: string
          title: string
          updatedAt: string
        }
        Insert: {
          createdAt?: string
          done?: boolean
          id?: string
          taskId: string
          title: string
          updatedAt?: string
        }
        Update: {
          createdAt?: string
          done?: boolean
          id?: string
          taskId?: string
          title?: string
          updatedAt?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_todos_taskId_fkey"
            columns: ["taskId"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          assignedTo: string | null
          category: string | null
          completedAt: string | null
          createdAt: string
          description: string | null
          dueAt: string | null
          id: string
          priority: string
          serviceId: string | null
          status: string
          submissionId: string | null
          title: string
          updatedAt: string
        }
        Insert: {
          assignedTo?: string | null
          category?: string | null
          completedAt?: string | null
          createdAt?: string
          description?: string | null
          dueAt?: string | null
          id?: string
          priority?: string
          serviceId?: string | null
          status?: string
          submissionId?: string | null
          title: string
          updatedAt?: string
        }
        Update: {
          assignedTo?: string | null
          category?: string | null
          completedAt?: string | null
          createdAt?: string
          description?: string | null
          dueAt?: string | null
          id?: string
          priority?: string
          serviceId?: string | null
          status?: string
          submissionId?: string | null
          title?: string
          updatedAt?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_assignedTo_fkey"
            columns: ["assignedTo"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_serviceId_fkey"
            columns: ["serviceId"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_submissionId_fkey"
            columns: ["submissionId"]
            isOneToOne: false
            referencedRelation: "form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      testimonials: {
        Row: {
          createdAt: string | null
          id: string
          postUrl: string
        }
        Insert: {
          createdAt?: string | null
          id?: string
          postUrl: string
        }
        Update: {
          createdAt?: string | null
          id?: string
          postUrl?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          bio: string | null
          company: string | null
          createdAt: string | null
          createdBy: string | null
          email: string
          firstName: string | null
          id: string
          isActive: boolean | null
          lastName: string | null
          phone: string | null
          profileImage: string | null
          role: string
          updatedAt: string | null
          updatedBy: string | null
        }
        Insert: {
          bio?: string | null
          company?: string | null
          createdAt?: string | null
          createdBy?: string | null
          email: string
          firstName?: string | null
          id: string
          isActive?: boolean | null
          lastName?: string | null
          phone?: string | null
          profileImage?: string | null
          role?: string
          updatedAt?: string | null
          updatedBy?: string | null
        }
        Update: {
          bio?: string | null
          company?: string | null
          createdAt?: string | null
          createdBy?: string | null
          email?: string
          firstName?: string | null
          id?: string
          isActive?: boolean | null
          lastName?: string | null
          phone?: string | null
          profileImage?: string | null
          role?: string
          updatedAt?: string | null
          updatedBy?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "users_created_by_fkey"
            columns: ["createdBy"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "users_updated_by_fkey"
            columns: ["updatedBy"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      increment_views: { Args: { post_slug: string }; Returns: undefined }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
