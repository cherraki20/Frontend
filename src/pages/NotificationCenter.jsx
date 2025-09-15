import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Check,
  Trash2,
  Filter,
  ArrowLeft,
  Users,
  Briefcase,
  AlertTriangle,
  MessageSquare,
  Calendar,
  CheckCircle,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const NotificationCenter = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('all');

  // Mock notifications data
  const notifications = [
    {
      id: 1,
      type: 'application',
      title: 'Nouvelle candidature',
      message: 'Ahmed Benali a postulé pour le poste "Développeur Frontend React"',
      time: '5 minutes',
      unread: true,
      priority: 'high',
      icon: Users,
      color: 'bg-blue-500',
      actionUrl: '/gerer-candidats',
    },
    {
      id: 2,
      type: 'application',
      title: 'Candidature mise à jour',
      message: 'Fatima Zahra a mis à jour son CV pour le poste "Designer UX/UI"',
      time: '1 heure',
      unread: true,
      priority: 'medium',
      icon: Users,
      color: 'bg-blue-500',
      actionUrl: '/gerer-candidats',
    },
    {
      id: 3,
      type: 'offer',
      title: 'Offre expirée bientôt',
      message: 'L\'offre "Chef de Projet Digital" expire dans 2 jours',
      time: '2 heures',
      unread: true,
      priority: 'high',
      icon: AlertTriangle,
      color: 'bg-yellow-500',
      actionUrl: '/job-management',
    },
    {
      id: 4,
      type: 'interview',
      title: 'Entretien confirmé',
      message: 'Entretien avec Youssef Alami confirmé pour demain à 14h00',
      time: '3 heures',
      unread: false,
      priority: 'medium',
      icon: Calendar,
      color: 'bg-green-500',
      actionUrl: '/planifier-entretien',
    },
    {
      id: 5,
      type: 'message',
      title: 'Nouveau message',
      message: 'Khadija Mansouri vous a envoyé un message concernant sa candidature',
      time: '5 heures',
      unread: false,
      priority: 'medium',
      icon: MessageSquare,
      color: 'bg-purple-500',
      actionUrl: '/dashboard',
    },
    {
      id: 6,
      type: 'system',
      title: 'Profil complété',
      message: 'Votre profil entreprise a été mis à jour avec succès',
      time: '1 jour',
      unread: false,
      priority: 'low',
      icon: CheckCircle,
      color: 'bg-green-500',
      actionUrl: '/company-profile',
    },
    {
      id: 7,
      type: 'offer',
      title: 'Offre publiée',
      message: 'Votre offre "Développeur Backend Node.js" a été publiée avec succès',
      time: '2 jours',
      unread: false,
      priority: 'low',
      icon: Briefcase,
      color: 'bg-blue-500',
      actionUrl: '/job-management',
    },
    {
      id: 8,
      type: 'application',
      title: 'Candidature retirée',
      message: 'Un candidat a retiré sa candidature pour "Designer UX/UI"',
      time: '3 jours',
      unread: false,
      priority: 'low',
      icon: Users,
      color: 'bg-gray-500',
      actionUrl: '/gerer-candidats',
    },
  ];

  const getFilteredNotifications = () => {
    if (selectedTab === 'all') return notifications;
    if (selectedTab === 'unread') return notifications.filter((n) => n.unread);
    return notifications.filter((n) => n.type === selectedTab);
  };

  const handleMarkAsRead = (notificationId) => {
    console.log(`Marking notification ${notificationId}`);
  };

  const handleMarkAllAsRead = () => {
    console.log('Marking all notifications');
  };

  const handleDeleteNotification = (notificationId) => {
    console.log(`Deleting notification ${notificationId}`);
  };

  const handleNotificationClick = (notification) => {
    if (notification.unread) {
      handleMarkAsRead(notification.id);
    }
    if (notification.actionUrl) {
      navigate(notification.actionUrl);
    }
  };

  const unreadCount = notifications.filter((n) => n.unread).length;
  const filteredNotifications = getFilteredNotifications();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dashboard')}
              className="text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au dashboard
            </Button>
            <div className="h-6 w-px bg-slate-300" />
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-slate-600" />
              <div>
                <h1 className="text-lg font-semibold text-slate-900">Centre de Notifications</h1>
                <p className="text-sm text-slate-600">
                  {unreadCount > 0
                    ? `${unreadCount} notification(s) non lue(s)`
                    : 'Toutes les notifications sont lues'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {unreadCount > 0 && (
              <Button variant="outline" onClick={handleMarkAllAsRead}>
                <Check className="w-4 h-4 mr-2" />
                Tout marquer comme lu
              </Button>
            )}
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filtres
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Summary Cards */}
          <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total</p>
                  <p className="text-2xl font-bold text-slate-900">{notifications.length}</p>
                </div>
                <Bell className="w-8 h-8 text-slate-400" />
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Non lues</p>
                  <p className="text-2xl font-bold text-red-600">{unreadCount}</p>
                </div>
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <Bell className="w-4 h-4 text-red-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Candidatures</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {notifications.filter((n) => n.type === 'application').length}
                  </p>
                </div>
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Offres</p>
                  <p className="text-2xl font-bold text-green-600">
                    {notifications.filter((n) => n.type === 'offer').length}
                  </p>
                </div>
                <Briefcase className="w-8 h-8 text-green-400" />
              </div>
            </Card>
          </div>

          {/* Notifications List */}
          <div className="lg:col-span-4">
            <Card className="p-0 overflow-hidden">
              <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
                <div className="border-b border-slate-200 px-6 py-4">
                  <TabsList className="grid w-full grid-cols-6">
                    <TabsTrigger value="all" className="relative">
                      Toutes
                      <Badge variant="secondary" className="ml-2 text-xs">
                        {notifications.length}
                      </Badge>
                    </TabsTrigger>
                    <TabsTrigger value="unread" className="relative">
                      Non lues
                      {unreadCount > 0 && (
                        <Badge variant="destructive" className="ml-2 text-xs">
                          {unreadCount}
                        </Badge>
                      )}
                    </TabsTrigger>
                    <TabsTrigger value="application">Candidatures</TabsTrigger>
                    <TabsTrigger value="offer">Offres</TabsTrigger>
                    <TabsTrigger value="interview">Entretiens</TabsTrigger>
                    <TabsTrigger value="system">Système</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value={selectedTab} className="m-0">
                  <div className="divide-y divide-slate-200">
                    {filteredNotifications.map((notification) => {
                      const IconComponent = notification.icon;
                      return (
                        <div
                          key={notification.id}
                          onClick={() => handleNotificationClick(notification)}
                          className={`p-6 hover:bg-slate-50 cursor-pointer transition-colors ${
                            notification.unread ? 'bg-blue-50/30' : ''
                          }`}
                        >
                          <div className="flex items-start space-x-4">
                            <div
                              className={`w-10 h-10 ${notification.color} rounded-full flex items-center justify-center flex-shrink-0`}
                            >
                              <IconComponent className="w-5 h-5 text-white" />
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <h3
                                      className={`text-sm font-medium ${
                                        notification.unread ? 'text-slate-900' : 'text-slate-700'
                                      }`}
                                    >
                                      {notification.title}
                                    </h3>
                                    {notification.unread && (
                                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    )}
                                    {notification.priority === 'high' && (
                                      <Badge variant="destructive" className="text-xs">
                                        Urgent
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-sm text-slate-600 mb-2 line-clamp-2">
                                    {notification.message}
                                  </p>
                                  <p className="text-xs text-slate-500">Il y a {notification.time}</p>
                                </div>

                                <div className="flex items-center space-x-2 ml-4">
                                  {notification.unread && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleMarkAsRead(notification.id);
                                      }}
                                      className="text-slate-400 hover:text-slate-600"
                                    >
                                      <Check className="w-4 h-4" />
                                    </Button>
                                  )}
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteNotification(notification.id);
                                    }}
                                    className="text-slate-400 hover:text-red-600"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {filteredNotifications.length === 0 && (
                      <div className="p-12 text-center">
                        <Bell className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucune notification</h3>
                        <p className="text-slate-600">
                          {selectedTab === 'unread'
                            ? 'Toutes vos notifications sont lues !'
                            : 'Aucune notification dans cette catégorie.'}
                        </p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;
