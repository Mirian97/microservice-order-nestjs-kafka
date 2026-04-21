import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationRepository {
  private notifications: any[] = [];

  save(notification: any) {
    this.notifications.push(notification);
  }

  findAll(): any[] {
    return this.notifications;
  }
}
