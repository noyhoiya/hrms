import jwt, { SignOptions } from 'jsonwebtoken';
import config from '../config/auth.config';
import { TokenPayload, Tokens } from '../interfaces/token.interface';
import { sequelize } from '../config/db.config';
import { initModels } from '../models/init-models';

const { refresh_token: refresh_token } = initModels(sequelize);

class TokenService {
  public generateToken(userId: number, roleId: number, secret: string, expiresIn: number): string {
    const payload = { userId, roleId };
    const options: SignOptions = { expiresIn };
    return jwt.sign(payload, secret, options);
  }

  public async generateAuthTokens(user: { user_id: number; role_id: number }): Promise<Tokens> {
    const accessTokenExpires = new Date(
      Date.now() + config.jwtExpiration! * 60 * 1000
    );
    const refreshTokenExpires = new Date(
      Date.now() + config.jwtRefreshExpiration! * 24 * 60 * 60 * 1000
    );

    const accessToken = this.generateToken(
      user.user_id,
      user.role_id,
      config.secret!,
      config.jwtExpiration! * 60
    );

    const refreshToken = this.generateToken(
      user.user_id,
      user.role_id,
      config.refresh!,
      config.jwtRefreshExpiration! * 24 * 60 * 60
    );

    await refresh_token.create({
      user_id: user.user_id,
      token: refreshToken,
      expires_at: refreshTokenExpires,
      revoked: 0
    });

    return {
      access: {
        token: accessToken,
        expires: accessTokenExpires
      },
      refresh: {
        token: refreshToken,
        expires: refreshTokenExpires
      }
    };
  }

  public verifyToken(token: string, secret: string): TokenPayload {
    return jwt.verify(token, secret) as TokenPayload;
  }

  public async revokeRefreshToken(token: string): Promise<void> {
    await refresh_token.update(
      { revoked: 1 },
      { where: { token } }
    );
  }

  public async isRefreshTokenValid(token: string): Promise<boolean> {
    const refreshToken = await refresh_token.findOne({
      where: { token, revoked: 0 }
    });

    return !!refreshToken && new Date(refreshToken.expires_at) > new Date();
  }
}

export default new TokenService();